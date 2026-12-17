import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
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

export interface ParticipantDetailsBlock {
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
}

export interface SelectedEventRecord {
  slug: string;
  title: string;
  category: string;
  school: string;
  club: string;
  feeIndividual: string;
  feeTeam: string;
}

export interface EventSelectionBlock {
  chosenEvents: string[];
  selectedEvents: SelectedEventRecord[];
  hackathonTrack: string;
  hackathonTrackCoordinator: string;
  teamName: string;
  termsAccepted: boolean;
}

export interface ConfirmationBlock {
  status: "draft" | "submitted";
  eventCount: number;
  termsAccepted: boolean;
}

export interface RegistrationDocument {
  uid: string;
  authProvider: "google";
  googleEmail: string;
  googleDisplayName: string;
  // Block 1: Participant details
  participantDetails: ParticipantDetailsBlock;
  // Block 2: Event selection
  eventSelection: EventSelectionBlock;
  // Block 3: Confirmation / payment review
  confirmation: ConfirmationBlock;
  // Flat mirror fields for easy querying in Firestore Console
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
  chosenEvents: string[];
  hackathonTrack: string;
  teamName: string;
  termsAccepted: boolean;
  status: "draft" | "submitted";
}

export interface RegistrationPayload
  extends ParticipantDetailsBlock,
    Omit<EventSelectionBlock, "termsAccepted"> {
  termsAccepted: boolean;
  status?: "draft" | "submitted";
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

/**
 * Saves Block 1 (participantDetails) as a draft when advancing from Step 1.
 */
export async function saveParticipantDetailsBlock(
  user: User,
  details: ParticipantDetailsBlock
): Promise<void> {
  const ref = doc(db, "registrations", user.uid);
  await setDoc(
    ref,
    {
      uid: user.uid,
      authProvider: "google",
      googleEmail: user.email ?? "",
      googleDisplayName: user.displayName ?? "",
      participantDetails: details,
      ...details,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/**
 * Saves Block 2 (eventSelection) when advancing from Step 2.
 */
export async function saveEventSelectionBlock(
  user: User,
  selection: EventSelectionBlock
): Promise<void> {
  const ref = doc(db, "registrations", user.uid);
  await setDoc(
    ref,
    {
      uid: user.uid,
      eventSelection: selection,
      chosenEvents: selection.chosenEvents,
      hackathonTrack: selection.hackathonTrack,
      teamName: selection.teamName,
      termsAccepted: selection.termsAccepted,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/**
 * Saves all three registration blocks (Details, Events, Confirmation)
 * and syncs the per-event subcollection `registrations/{uid}/events/{slug}`.
 */
export async function saveRegistration(
  user: User,
  payload: RegistrationPayload
): Promise<void> {
  const status = payload.status ?? "submitted";
  const ref = doc(db, "registrations", user.uid);

  const participantDetails: ParticipantDetailsBlock = {
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    college: payload.college,
    year: payload.year,
  };

  const eventSelection: EventSelectionBlock = {
    chosenEvents: payload.chosenEvents,
    selectedEvents: payload.selectedEvents,
    hackathonTrack: payload.hackathonTrack,
    hackathonTrackCoordinator: payload.hackathonTrackCoordinator,
    teamName: payload.teamName,
    termsAccepted: payload.termsAccepted,
  };

  const confirmation: ConfirmationBlock = {
    status,
    eventCount: payload.chosenEvents.length,
    termsAccepted: payload.termsAccepted,
  };

  await setDoc(
    ref,
    {
      uid: user.uid,
      authProvider: "google",
      googleEmail: user.email ?? "",
      googleDisplayName: user.displayName ?? "",
      participantDetails,
      eventSelection,
      confirmation,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      college: payload.college,
      year: payload.year,
      chosenEvents: payload.chosenEvents,
      hackathonTrack: payload.hackathonTrack,
      teamName: payload.teamName,
      termsAccepted: payload.termsAccepted,
      status,
      ...(status === "submitted" ? { submittedAt: serverTimestamp() } : {}),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // Sync per-event subcollection documents for each chosen event.
  const eventsCol = collection(db, "registrations", user.uid, "events");
  const existing = await getDocs(eventsCol);
  const keepSlugs = new Set(payload.chosenEvents);

  const deletions = existing.docs
    .filter((d) => !keepSlugs.has(d.id))
    .map((d) => deleteDoc(d.ref));

  const writes = payload.selectedEvents.map((ev) =>
    setDoc(
      doc(eventsCol, ev.slug),
      {
        ...ev,
        uid: user.uid,
        participantName: payload.name,
        participantEmail: payload.email,
        participantPhone: payload.phone,
        college: payload.college,
        year: payload.year,
        teamName: payload.teamName,
        hackathonTrack:
          ev.slug === "grand-hackathon" ? payload.hackathonTrack : "",
        status,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    )
  );

  await Promise.all([...deletions, ...writes]);
}

export async function loadRegistration(
  uid: string
): Promise<Partial<RegistrationDocument> | null> {
  const ref = doc(db, "registrations", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as Partial<RegistrationDocument>;
}

/**
 * Mirrors saved registration data to the Google Apps Script spreadsheet webhook.
 */
export async function syncRegistrationToSheet(
  user: User,
  payload: RegistrationPayload
): Promise<void> {
  const webhookUrl = process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return;

  await fetch(webhookUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      uid: user.uid,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      college: payload.college,
      year: payload.year,
      events: payload.selectedEvents.map((ev) => ev.title),
      hackathonTrack: payload.hackathonTrack,
      teamName: payload.teamName,
      status: payload.status ?? "submitted",
    }),
  });
}
