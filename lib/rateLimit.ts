import crypto from "node:crypto";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebaseAdmin";

const COLLECTION = "_rate_limits";

function makeDocId(namespace: string, key: string): string {
  const hash = crypto
    .createHash("sha256")
    .update(`${namespace}:${key}`)
    .digest("hex")
    .slice(0, 32);
  return `${namespace}_${hash}`;
}

/**
 * Serverless-safe Firestore-backed sliding/fixed window rate limiter.
 * Fails open gracefully on any transient Firestore error so real users
 * never see HTTP 500 responses.
 */
export async function consumeRateLimit(params: {
  namespace: string;
  key: string;
  maxRequests: number;
  windowMs: number;
}): Promise<{ limited: boolean }> {
  const db = getAdminDb();
  if (!db) {
    return { limited: false };
  }

  const ref = db
    .collection(COLLECTION)
    .doc(makeDocId(params.namespace, params.key));
  const now = Date.now();

  try {
    const limited = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const data = snap.exists ? snap.data() : undefined;
      const resetAt = typeof data?.resetAt === "number" ? data.resetAt : 0;
      const count = typeof data?.count === "number" ? data.count : 0;

      if (!snap.exists || now >= resetAt) {
        const nextReset = now + params.windowMs;
        tx.set(ref, {
          namespace: params.namespace,
          count: 1,
          resetAt: nextReset,
          expiresAt: Timestamp.fromMillis(nextReset),
          updatedAt: now,
        });
        return false;
      }

      if (count >= params.maxRequests) {
        return true;
      }

      tx.set(
        ref,
        {
          count: count + 1,
          updatedAt: now,
        },
        { merge: true }
      );
      return false;
    });

    return { limited };
  } catch (error) {
    console.warn(`[rateLimit:${params.namespace}] Firestore fallback (fail-open):`, error);
    return { limited: false };
  }
}

/**
 * Read-only rate limit check (for flows like PIN verification that only
 * increment counters on failed attempts).
 */
export async function checkRateLimit(params: {
  namespace: string;
  key: string;
  maxRequests: number;
}): Promise<{ limited: boolean }> {
  const db = getAdminDb();
  if (!db) {
    return { limited: false };
  }

  const ref = db
    .collection(COLLECTION)
    .doc(makeDocId(params.namespace, params.key));
  const now = Date.now();

  try {
    const snap = await ref.get();
    if (!snap.exists) return { limited: false };
    const data = snap.data();
    const resetAt = typeof data?.resetAt === "number" ? data.resetAt : 0;
    const count = typeof data?.count === "number" ? data.count : 0;
    if (now >= resetAt) return { limited: false };
    return { limited: count >= params.maxRequests };
  } catch (error) {
    console.warn(`[rateLimit:${params.namespace}] Check error (fail-open):`, error);
    return { limited: false };
  }
}

/**
 * Records a failed attempt in the Firestore rate-limit bucket with TTL expiry.
 */
export async function recordRateLimitHit(params: {
  namespace: string;
  key: string;
  windowMs: number;
}): Promise<void> {
  const db = getAdminDb();
  if (!db) return;

  const ref = db
    .collection(COLLECTION)
    .doc(makeDocId(params.namespace, params.key));
  const now = Date.now();

  try {
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const data = snap.exists ? snap.data() : undefined;
      const resetAt = typeof data?.resetAt === "number" ? data.resetAt : 0;
      const count = typeof data?.count === "number" ? data.count : 0;

      if (!snap.exists || now >= resetAt) {
        const nextReset = now + params.windowMs;
        tx.set(ref, {
          namespace: params.namespace,
          count: 1,
          resetAt: nextReset,
          expiresAt: Timestamp.fromMillis(nextReset),
          updatedAt: now,
        });
        return;
      }

      tx.set(
        ref,
        {
          count: count + 1,
          updatedAt: now,
        },
        { merge: true }
      );
    });
  } catch (error) {
    console.warn(`[rateLimit:${params.namespace}] Record error (ignored):`, error);
  }
}

/**
 * Clears a rate-limit bucket (e.g. after successful PIN authentication).
 */
export async function clearRateLimit(params: {
  namespace: string;
  key: string;
}): Promise<void> {
  const db = getAdminDb();
  if (!db) return;

  try {
    await db
      .collection(COLLECTION)
      .doc(makeDocId(params.namespace, params.key))
      .delete();
  } catch (error) {
    console.warn(`[rateLimit:${params.namespace}] Clear error (ignored):`, error);
  }
}
