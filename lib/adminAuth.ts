import { NextRequest, NextResponse } from "next/server";
import type { DecodedIdToken } from "firebase-admin/auth";
import { getAdminAuth, getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebaseAdmin";

export interface AdminAuthResult {
  ok: true;
  user: DecodedIdToken;
}

export interface AdminAuthError {
  ok: false;
  response: NextResponse;
}

/**
 * Verifies the Firebase ID token from Authorization: Bearer <token>
 * with revocation check (matching tankech's security model), and enforces
 * ADMIN_EMAILS allowlist if configured in environment variables.
 */
export async function requireAdmin(
  request: NextRequest
): Promise<AdminAuthResult | AdminAuthError> {
  if (!isFirebaseAdminConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Firebase Admin is not configured yet. Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to .env.local.",
          code: "FIREBASE_NOT_CONFIGURED",
        },
        { status: 503 }
      ),
    };
  }

  const authHeader = request.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Missing access token." },
        { status: 401 }
      ),
    };
  }

  try {
    const adminAuth = getAdminAuth();
    if (!adminAuth) {
      throw new Error("Admin Auth unavailable");
    }

    // Revocation check enabled (checkRevoked = true)
    const decoded = await adminAuth.verifyIdToken(token, true);

    const allowedEmailsRaw = process.env.ADMIN_EMAILS || "";
    if (allowedEmailsRaw.trim().length > 0) {
      const allowed = allowedEmailsRaw
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);
      const userEmail = (decoded.email || "").toLowerCase();
      if (!userEmail || !allowed.includes(userEmail)) {
        return {
          ok: false,
          response: NextResponse.json(
            { error: "This account is not authorized for the admin dashboard." },
            { status: 403 }
          ),
        };
      }
    }

    return { ok: true, user: decoded };
  } catch (error) {
    console.warn("[adminAuth] Token verification failed:", error);
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid or expired session. Please sign in again." },
        { status: 401 }
      ),
    };
  }
}

export function requireDb() {
  const db = getAdminDb();
  if (!db) {
    return null;
  }
  return db;
}
