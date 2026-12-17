import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
export const db = getFirestore(app);

export interface RegistrationPayload {
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
  chosenEvents: string[];
  hackathonTrack: string;
  teamName: string;
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function saveRegistration(
  uid: string,
  payload: RegistrationPayload
): Promise<void> {
  const ref = doc(db, "registrations", uid);
  await setDoc(
    ref,
    {
      ...payload,
      uid,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function loadRegistration(
  uid: string
): Promise<Partial<RegistrationPayload> | null> {
  const ref = doc(db, "registrations", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as Partial<RegistrationPayload>;
}
