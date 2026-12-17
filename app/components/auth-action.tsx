"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { firebaseConfigured, getFirebaseAuth } from "../../lib/firebase-client";

export default function AuthAction() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, user => setSignedIn(Boolean(user?.emailVerified)));
  }, []);
  const label = signedIn ? "Register" : "Sign in";
  return <Link className="wf-register-link" href={signedIn ? "/register" : "/login"}>{label} <span>↗</span></Link>;
}
