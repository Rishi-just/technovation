"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { firebaseConfigured, getFirebaseAuth } from "../../lib/firebase-client";
import RegistrationWizard from "./registration-wizard";

export default function RegistrationGate({ initialEvent }: { initialEvent: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(!firebaseConfigured);

  useEffect(() => {
    if (!firebaseConfigured) return;
    const auth = getFirebaseAuth();
    if (!auth) { setBlocked(true); return; }
    const nextPath = `/register${initialEvent ? `?event=${encodeURIComponent(initialEvent)}` : ""}`;
    return onAuthStateChanged(auth, user => {
      if (user?.emailVerified) { setReady(true); return; }
      setReady(false);
      router.replace(`/login?next=${encodeURIComponent(nextPath)}`);
    });
  }, [initialEvent, router]);

  if (blocked) return <div className="wf-auth-notice"><b>Registration opens after Firebase setup.</b><span>Explore all planets and event details now. Once Firebase is connected, sign in here to register.</span><Link className="wf-outline-button" href="/events">Continue exploring <span>↗</span></Link></div>;
  if (!ready) return <div className="wf-auth-notice" role="status"><b>Checking your participant account…</b></div>;
  return <RegistrationWizard initialEvent={initialEvent} />;
}
