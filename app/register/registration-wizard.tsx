"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  eventCategories,
  eventSlug,
  events,
  EventCategory,
  hackathonTracks,
} from "../../lib/events";
import {
  auth,
  loadRegistration,
  saveEventSelectionBlock,
  saveParticipantDetailsBlock,
  saveRegistration,
  signInWithGoogle,
  signOutUser,
  syncRegistrationToSheet,
  type SelectedEventRecord,
} from "../../lib/firebase";

type FormDetails = {
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
};
const emptyDetails: FormDetails = {
  name: "",
  email: "",
  phone: "",
  college: "",
  year: "",
};

function sanitizePhone(value: string): string {
  return value.replace(/\D/g, "").slice(0, 10);
}

export default function RegistrationWizard({
  initialEvent,
}: {
  initialEvent: string;
}) {
  const initial = useMemo(
    () => events.find((event) => eventSlug(event.title) === initialEvent),
    [initialEvent]
  );

  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveError, setSaveError] = useState("");

  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<FormDetails>(emptyDetails);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [category, setCategory] = useState<EventCategory | "All categories">(
    initial?.category ?? "All categories"
  );
  const [chosen, setChosen] = useState<string[]>(
    initial ? [eventSlug(initial.title)] : []
  );
  const [track, setTrack] = useState("");
  const [teamName, setTeamName] = useState("");
  const [terms, setTerms] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) return;

      setDetails((current) => ({
        ...current,
        name: current.name || nextUser.displayName || "",
        email: current.email || nextUser.email || "",
      }));

      try {
        const saved = await loadRegistration(nextUser.uid);
        if (saved) {
          const savedDetails = saved.participantDetails;
          const savedSelection = saved.eventSelection;

          setDetails((current) => ({
            name:
              savedDetails?.name ||
              saved.name ||
              current.name ||
              nextUser.displayName ||
              "",
            email:
              savedDetails?.email ||
              saved.email ||
              current.email ||
              nextUser.email ||
              "",
            phone: sanitizePhone(
              savedDetails?.phone || saved.phone || current.phone
            ),
            college: savedDetails?.college || saved.college || current.college,
            year: savedDetails?.year || saved.year || current.year,
          }));

          const savedChosen =
            savedSelection?.chosenEvents ?? saved.chosenEvents;
          if (savedChosen?.length && !initial) {
            setChosen(savedChosen);
          }

          const savedTrack =
            savedSelection?.hackathonTrack ?? saved.hackathonTrack;
          if (savedTrack) {
            setTrack(savedTrack);
          }

          const savedTeam = savedSelection?.teamName ?? saved.teamName;
          if (savedTeam) {
            setTeamName(savedTeam);
          }

          const savedTerms =
            savedSelection?.termsAccepted ?? saved.termsAccepted;
          if (typeof savedTerms === "boolean") {
            setTerms(savedTerms);
          }
        }
      } catch {
        // Ignore initial load errors (e.g. offline or rules not published yet).
      }
    });
    return () => unsub();
  }, [initial]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Google sign-in failed."
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await signOutUser();
      setSaveState("idle");
    } finally {
      setAuthBusy(false);
    }
  };

  const filteredEvents = events.filter(
    (event) =>
      (category === "All categories" || event.category === category) &&
      event.title.toLowerCase().includes(search.toLowerCase())
  );
  const selectedItems = chosen
    .map((slug) => events.find((event) => eventSlug(event.title) === slug))
    .filter((event): event is (typeof events)[number] => Boolean(event));

  const selectedEventRecords: SelectedEventRecord[] = selectedItems.map(
    (event) => ({
      slug: eventSlug(event.title),
      title: event.title,
      category: event.category,
      school: event.school,
      club: event.club,
      feeIndividual: event.feeIndividual ?? "",
      feeTeam: event.feeTeam ?? "",
    })
  );

  const hackathonChosen = chosen.includes(eventSlug("Grand Hackathon"));
  const trackChoiceNeeded = hackathonChosen && !track;
  const trackCoordinator =
    hackathonTracks.find((item) => item.name === track)?.coordinator ?? "";

  const updateDetail = (field: keyof FormDetails, value: string) => {
    const nextValue = field === "phone" ? sanitizePhone(value) : value;
    setDetails((current) => ({ ...current, [field]: nextValue }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (!details.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
      next.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(details.phone))
      next.phone = "Enter a valid 10-digit phone number.";
    if (!details.college.trim()) next.college = "Enter your college name.";
    if (!details.year.trim()) next.year = "Enter your year and branch.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const toggleEvent = (slug: string) =>
    setChosen((current) =>
      current.includes(slug)
        ? current.filter((value) => value !== slug)
        : [...current, slug]
    );

  const advanceEvents = () => {
    const next: Record<string, string> = {};
    if (!chosen.length) next.events = "Choose at least one event.";
    if (trackChoiceNeeded) next.track = "Choose one hackathon track.";
    if (!terms) next.terms = "Accept the terms to continue.";
    setErrors(next);
    if (!Object.keys(next).length) {
      if (user) {
        saveEventSelectionBlock(user, {
          chosenEvents: chosen,
          selectedEvents: selectedEventRecords,
          hackathonTrack: track,
          hackathonTrackCoordinator: trackCoordinator,
          teamName,
          termsAccepted: terms,
        }).catch(() => {});
      }
      setStep(3);
    }
  };

  const submitDetails = (event: FormEvent) => {
    event.preventDefault();
    if (validateDetails()) {
      if (user) {
        saveParticipantDetailsBlock(user, details).catch(() => {});
      }
      setStep(2);
    }
  };

  const handleSaveToFirestore = async () => {
    setSaveError("");
    let activeUser = user;
    if (!activeUser) {
      setAuthBusy(true);
      try {
        activeUser = await signInWithGoogle();
      } catch (err) {
        setAuthError(
          err instanceof Error ? err.message : "Google sign-in is required to save."
        );
        setAuthBusy(false);
        return;
      }
      setAuthBusy(false);
    }

    setSaveState("saving");
    try {
      const payload = {
        ...details,
        chosenEvents: chosen,
        selectedEvents: selectedEventRecords,
        hackathonTrack: track,
        hackathonTrackCoordinator: trackCoordinator,
        teamName,
        termsAccepted: terms,
        status: "submitted" as const,
      };
      await saveRegistration(activeUser, payload);
      await syncRegistrationToSheet(activeUser, payload).catch(() => {});
      setSaveState("saved");
    } catch (err) {
      setSaveState("error");
      setSaveError(
        err instanceof Error
          ? err.message
          : "Could not save registration to Firestore."
      );
    }
  };

  return (
    <div className="wf-registration-card">
      <div
        style={{
          padding: "16px clamp(22px, 5vw, 46px)",
          borderBottom: "1px solid var(--line)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          background: "rgba(255,255,255,0.015)",
        }}
      >
        <div style={{ display: "grid", gap: "4px" }}>
          <span
            style={{
              color: "#e9b986",
              font: "9px 'DM Mono'",
              letterSpacing: ".14em",
            }}
          >
            {user ? "GOOGLE ACCOUNT CONNECTED" : "GOOGLE AUTHENTICATION"}
          </span>
          <span style={{ color: "#cbd4e2", fontSize: "12px" }}>
            {user
              ? `${user.displayName || "Participant"} (${user.email})`
              : "Sign in with Google to auto-fill and save your registration."}
          </span>
          {authError && (
            <small className="wf-form-error" role="alert">
              {authError}
            </small>
          )}
        </div>
        {user ? (
          <button
            type="button"
            className="wf-secondary-button"
            onClick={handleSignOut}
            disabled={authBusy}
          >
            Sign out
          </button>
        ) : (
          <button
            type="button"
            className="wf-outline-button"
            onClick={handleGoogleSignIn}
            disabled={authBusy}
          >
            {authBusy ? "Connecting..." : "Continue with Google"} <span>↗</span>
          </button>
        )}
      </div>

      <div className="wf-steps" aria-label="Registration progress">
        {["Details", "Events", "Confirm"].map((label, index) => (
          <div
            className={
              step === index + 1 ? "active" : step > index + 1 ? "complete" : ""
            }
            key={label}
          >
            <span>{step > index + 1 ? "✓" : index + 1}</span>
            {label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <form className="wf-form" onSubmit={submitDetails} noValidate>
          <div className="wf-form-grid">
            {(
              [
                ["name", "Full name", "text"],
                ["email", "Email", "email"],
                ["phone", "Phone (10 digits)", "tel"],
                ["college", "College", "text"],
                ["year", "Year / branch", "text"],
              ] as const
            ).map(([field, label, type]) => (
              <label className="wf-field" key={field}>
                <span>{label}</span>
                <input
                  type={type}
                  inputMode={field === "phone" ? "numeric" : undefined}
                  maxLength={field === "phone" ? 10 : undefined}
                  pattern={field === "phone" ? "[0-9]{10}" : undefined}
                  placeholder={
                    field === "phone" ? "10-digit mobile number" : undefined
                  }
                  autoComplete={
                    field === "name"
                      ? "name"
                      : field === "email"
                      ? "email"
                      : field === "phone"
                      ? "tel"
                      : "off"
                  }
                  value={details[field]}
                  onChange={(e) => updateDetail(field, e.target.value)}
                  aria-invalid={Boolean(errors[field])}
                />
                {errors[field] && <small role="alert">{errors[field]}</small>}
              </label>
            ))}
          </div>
          <button className="wf-primary-button" type="submit">
            Continue to events <span>→</span>
          </button>
        </form>
      )}

      {step === 2 && (
        <section className="wf-form wf-event-selection">
          <div className="wf-field">
            <span>
              Select events <i>({events.length} available)</i>
            </span>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as EventCategory | "All categories")
              }
            >
              <option>All categories</option>
              {eventCategories.map((item) => (
                <option key={item.name}>{item.name}</option>
              ))}
            </select>
          </div>
          <label className="wf-search wf-registration-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find an event"
              aria-label="Find an event"
            />
          </label>
          <div className="wf-checkbox-list">
            {filteredEvents.map((event) => {
              const slug = eventSlug(event.title);
              return (
                <label key={slug} className="wf-checkbox-row">
                  <input
                    type="checkbox"
                    checked={chosen.includes(slug)}
                    onChange={() => toggleEvent(slug)}
                  />
                  <span>{event.title}</span>
                  <small>{event.category}</small>
                </label>
              );
            })}
          </div>
          {hackathonChosen && (
            <div className="wf-field wf-track-select">
              <span>Hackathon track</span>
              <select
                value={track}
                onChange={(e) => setTrack(e.target.value)}
              >
                <option value="">Choose one track</option>
                {hackathonTracks.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.track && <small role="alert">{errors.track}</small>}
            </div>
          )}
          {selectedItems.length > 0 && (
            <label className="wf-field wf-team-field">
              <span>
                Team name <i>(if registering as a team)</i>
              </span>
              <input
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Optional"
              />
            </label>
          )}
          <label className="wf-terms">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <span>
              I confirm my participant details and event selections are accurate.
            </span>
          </label>
          {errors.terms && (
            <small className="wf-form-error" role="alert">
              {errors.terms}
            </small>
          )}
          {errors.events && (
            <small className="wf-form-error" role="alert">
              {errors.events}
            </small>
          )}
          <div className="wf-form-actions">
            <button
              className="wf-secondary-button"
              onClick={() => setStep(1)}
            >
              ← Back to details
            </button>
            <button className="wf-primary-button" onClick={advanceEvents}>
              Review &amp; save <span>→</span>
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="wf-payment-step">
          <div className="wf-payment-mark">03</div>
          <h2>Review &amp; save registration</h2>
          <p className="wf-payment-note">
            {saveState === "saved"
              ? "Your registration has been saved to your Google account in Firestore."
              : "Save your registration details to Firestore using your Google account."}
          </p>
          <div className="wf-review-grid">
            <div>
              <span>PARTICIPANT</span>
              <b>{details.name}</b>
              <small>
                {details.email} · {details.phone}
              </small>
            </div>
            <div>
              <span>COLLEGE</span>
              <b>{details.college}</b>
              <small>{details.year}</small>
            </div>
            <div>
              <span>SELECTED EVENTS</span>
              <b>
                {selectedItems.length}{" "}
                {selectedItems.length === 1 ? "event" : "events"}
              </b>
              <small>
                {selectedItems.map((event) => event.title).join(" · ")}
              </small>
            </div>
            {(track || teamName) && (
              <div>
                <span>{track ? "HACKATHON TRACK" : "TEAM NAME"}</span>
                <b>{track || teamName}</b>
                <small>
                  {track
                    ? `${trackCoordinator}${teamName ? ` · Team: ${teamName}` : ""}`
                    : "Team registration"}
                </small>
              </div>
            )}
          </div>

          {saveState === "saved" ? (
            <div className="wf-payment-unavailable">
              <span>REGISTRATION SAVED · FIRESTORE SYNCED</span>
              <p>
                Saved under {user?.email}. All 3 blocks and {selectedItems.length}{" "}
                event record(s) are stored in Firestore.
              </p>
            </div>
          ) : (
            <div className="wf-payment-unavailable">
              <span>READY TO SUBMIT</span>
              <p>
                {user
                  ? `Signed in as ${user.email}. Click below to save your registration to Firestore.`
                  : "Clicking save will prompt you to sign in with Google and store your registration."}
              </p>
            </div>
          )}

          {saveError && (
            <small className="wf-form-error" role="alert">
              {saveError}
            </small>
          )}

          <div className="wf-form-actions">
            <button
              className="wf-secondary-button"
              onClick={() => setStep(2)}
            >
              ← Edit event choices
            </button>
            <button
              type="button"
              className="wf-primary-button"
              onClick={handleSaveToFirestore}
              disabled={saveState === "saving" || authBusy}
            >
              {saveState === "saving"
                ? "Saving..."
                : saveState === "saved"
                ? "Update registration"
                : user
                ? "Save registration"
                : "Sign in with Google & Save"}{" "}
              <span>↗</span>
            </button>
            <Link className="wf-text-button" href="/events">
              Browse more events ↗
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
