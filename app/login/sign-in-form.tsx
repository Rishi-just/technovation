"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { browserLocalPersistence, createUserWithEmailAndPassword, onAuthStateChanged, sendEmailVerification, setPersistence, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { firebaseConfigured, getFirebaseAuth } from "../../lib/firebase-client";
import Link from "next/link";

export default function SignInForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "create-account">("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, user => {
      if (user?.emailVerified) router.replace(nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/");
    });
  }, [nextPath, router]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(""); setNotice("");
    if (!firebaseConfigured) return setError("Firebase is not connected yet. The event and planet pages remain open to explore.");
    if (mode === "create-account" && password.length < 8) return setError("Use a password with at least 8 characters.");
    setBusy(true);
    try {
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Firebase sign-in is unavailable.");
      await setPersistence(auth, browserLocalPersistence);
      if (mode === "create-account") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await sendEmailVerification(credential.user);
        await signOut(auth);
        setNotice("Check your email for the verification link. After verifying it, sign in here to register.");
      } else {
        const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
        if (!credential.user.emailVerified) {
          await signOut(auth);
          setError("Verify your email first, then sign in again.");
          return;
        }
        router.replace(nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/");
      }
    } catch (cause) {
      const code = cause instanceof Error && "code" in cause ? String(cause.code) : "";
      const messages: Record<string, string> = {
        "auth/email-already-in-use": "An account already uses this email. Sign in instead.",
        "auth/invalid-credential": "Email or password is incorrect.",
        "auth/invalid-email": "Enter a valid email address.",
        "auth/too-many-requests": "Too many attempts. Wait a little and try again.",
        "auth/weak-password": "Use a stronger password with at least 8 characters.",
      };
      setError(messages[code] ?? (cause instanceof Error ? cause.message : "Sign-in could not be completed."));
    } finally {
      setBusy(false);
    }
  };

  return <div className="wf-registration-card wf-auth-card">
    <div className="wf-auth-tabs"><button className={mode === "sign-in" ? "active" : ""} onClick={() => { setMode("sign-in"); setError(""); setNotice(""); }}>Sign in</button><button className={mode === "create-account" ? "active" : ""} onClick={() => { setMode("create-account"); setError(""); setNotice(""); }}>Create account</button></div>
    <form className="wf-form" onSubmit={submit}>
      {!firebaseConfigured && <div className="wf-auth-notice"><b>Explore while Firebase is being connected.</b><span>Planet pages and event details are public. Registration stays protected until Firebase is configured.</span></div>}
      <label className="wf-field"><span>Email address</span><input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>
      <label className="wf-field"><span>Password</span><input type="password" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required minLength={8} value={password} onChange={event => setPassword(event.target.value)} /></label>
      {notice && <p className="wf-auth-success" role="status">{notice}</p>}
      {error && <p className="wf-auth-error" role="alert">{error}</p>}
      <button className="wf-primary-button" type="submit" disabled={busy || !firebaseConfigured}>{busy ? "Please wait…" : mode === "sign-in" ? "Sign in to continue" : "Create account"}<span>↗</span></button>
      <Link className="wf-text-button" href="/events">Explore events without an account ↗</Link>
      <p className="wf-auth-footnote">Email verification is required before registration. Your event browsing does not require an account.</p>
    </form>
  </div>;
}
