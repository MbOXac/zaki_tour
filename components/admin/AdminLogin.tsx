"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ArrowLeft, Eye, Lock, LogIn } from "lucide-react";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebaseClient";

interface AdminLoginProps {
  onEnterDemoMode: () => void;
}

export default function AdminLogin({ onEnterDemoMode }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const firebaseReady = isFirebaseClientConfigured();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const auth = getFirebaseClientAuth();
    if (!auth) {
      setError(
        "Firebase Authentication is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys in .env.local or preview the dashboard in local demo mode below."
      );
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      console.error("[AdminLogin] Sign-in failed:", err);
      setError(
        "Incorrect email or password. Please verify your Firebase Auth credentials."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-forest px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-2xl shadow-black/35">
        <div className="bg-forest-deep px-8 py-8 text-center text-white">
          <div className="relative mx-auto h-16 w-20">
            <Image
              src="/images/zaki-emblem.png"
              alt="Zaki Tours & Adventures"
              fill
              sizes="80px"
              className="object-contain"
              priority
            />
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
            Zaki Tours &amp; Adventures
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-white">
            Agency Admin Portal
          </h1>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-forest"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@zakitours.com"
                className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/50 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-forest"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/50 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition hover:bg-forest-deep disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>

          {!firebaseReady && (
            <div className="mt-6 rounded-2xl border border-gold/50 bg-sand-soft p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-forest">
                <Lock className="h-3.5 w-3.5 text-gold-dark" />
                Firebase .env.local Not Connected Yet
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Once you add your Firebase Auth &amp; Firestore keys to{" "}
                <code className="rounded bg-white px-1 py-0.5 text-forest">
                  .env.local
                </code>
                , this portal locks strictly to your admin accounts. You can
                preview the full dashboard locally right now:
              </p>
              <button
                type="button"
                onClick={onEnterDemoMode}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-forest bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:bg-forest hover:text-gold"
              >
                <Eye className="h-4 w-4" />
                Preview Admin Dashboard (Local Demo)
              </button>
            </div>
          )}

          <div className="mt-6 border-t border-sand pt-4 text-center">
            <Link
              href="/en"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-forest"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
