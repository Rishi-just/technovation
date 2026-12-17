"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { eventCategories, eventSlug, events, EventCategory, hackathonTracks } from "../../lib/events";
import { getFirebaseAuth, getFirebaseDb } from "../../lib/firebase-client";

type FormDetails = { name: string; email: string; phone: string; college: string; year: string };
const emptyDetails: FormDetails = { name: "", email: "", phone: "", college: "", year: "" };

export default function RegistrationWizard({ initialEvent }: { initialEvent: string }) {
  const initial = useMemo(() => events.find(event => eventSlug(event.title) === initialEvent), [initialEvent]);
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState(emptyDetails);
  const [accountEmail, setAccountEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [category, setCategory] = useState<EventCategory | "All categories">(initial?.category ?? "Technical Events");
  const [chosen, setChosen] = useState<string[]>(initial ? [eventSlug(initial.title)] : []);
  const [track, setTrack] = useState("");
  const [teamName, setTeamName] = useState("");
  const [terms, setTerms] = useState(false);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [registrationId, setRegistrationId] = useState("");
  useEffect(() => {
    const email = getFirebaseAuth()?.currentUser?.email ?? "";
    if (email) { setAccountEmail(email); setDetails(current => ({ ...current, email })); }
  }, []);
  const filteredEvents = events.filter(event => (category === "All categories" || event.category === category) && event.title.toLowerCase().includes(search.toLowerCase()));
  const selectedItems = chosen.map(slug => events.find(event => eventSlug(event.title) === slug)).filter((event): event is (typeof events)[number] => Boolean(event));
  const hackathonChosen = chosen.includes(eventSlug("Grand Hackathon"));
  const trackChoiceNeeded = hackathonChosen && !track;

  const updateDetail = (field: keyof FormDetails, value: string) => {
    setDetails(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: "" }));
  };
  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (!details.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) next.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s()-]{7,}$/.test(details.phone)) next.phone = "Enter a valid phone number.";
    if (!details.college.trim()) next.college = "Enter your college name.";
    if (!details.year.trim()) next.year = "Enter your year and branch.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const toggleEvent = (slug: string) => setChosen(current => current.includes(slug) ? current.filter(value => value !== slug) : [...current, slug]);
  const advanceEvents = () => {
    const next: Record<string, string> = {};
    if (!chosen.length) next.events = "Choose at least one event.";
    if (trackChoiceNeeded) next.track = "Choose one hackathon track.";
    if (!terms) next.terms = "Accept the terms to continue.";
    setErrors(next);
    if (!Object.keys(next).length) setStep(3);
  };
  const submitDetails = (event: FormEvent) => { event.preventDefault(); if (validateDetails()) setStep(2); };
  const submitRegistration = async () => {
    setSaving(true); setSubmitError("");
    try {
      const user = getFirebaseAuth()?.currentUser;
      const db = getFirebaseDb();
      if (!user?.emailVerified || !db) throw new Error("Sign in with a verified email before submitting.");
      const result = await addDoc(collection(db, "registrations"), {
        userId: user.uid,
        email: user.email,
        participant: { name: details.name.trim(), phone: details.phone.trim(), college: details.college.trim(), year: details.year.trim() },
        events: selectedItems.map(event => ({ slug: eventSlug(event.title), title: event.title, category: event.category })),
        hackathonTrack: track || null,
        teamName: teamName.trim() || null,
        status: "submitted",
        submittedAt: serverTimestamp(),
      });
      setRegistrationId(result.id);
    } catch (cause) {
      setSubmitError(cause instanceof Error ? cause.message : "Registration could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return <div className="wf-registration-card">
    <div className="wf-steps" aria-label="Registration progress">{["Details", "Events", "Submit"].map((label, index) => <div className={step === index + 1 ? "active" : step > index + 1 ? "complete" : ""} key={label}><span>{step > index + 1 ? "✓" : index + 1}</span>{label}</div>)}</div>
    {step === 1 && <form className="wf-form" onSubmit={submitDetails} noValidate><div className="wf-form-grid">
      {([ ["name", "Full name", "text"], ["email", "Verified account email", "email"], ["phone", "Phone", "tel"], ["college", "College", "text"], ["year", "Year / branch", "text"] ] as const).map(([field, label, type]) => <label className="wf-field" key={field}><span>{label}</span><input type={type} autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : "off"} value={field === "email" ? accountEmail || details.email : details[field]} readOnly={field === "email" && Boolean(accountEmail)} onChange={e => updateDetail(field, e.target.value)} aria-invalid={Boolean(errors[field])} />{errors[field] && <small role="alert">{errors[field]}</small>}</label>)}
    </div><button className="wf-primary-button" type="submit">Continue to events <span>→</span></button></form>}
    {step === 2 && <section className="wf-form wf-event-selection"><div className="wf-field"><span>Select events <i>({events.length} available)</i></span><select value={category} onChange={e => setCategory(e.target.value as EventCategory | "All categories")}><option>All categories</option>{eventCategories.map(item => <option key={item.name}>{item.name}</option>)}</select></div><label className="wf-search wf-registration-search"><span aria-hidden="true">⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find an event" aria-label="Find an event" /></label>
      <div className="wf-checkbox-list">{filteredEvents.map(event => { const slug = eventSlug(event.title); return <label key={slug} className="wf-checkbox-row"><input type="checkbox" checked={chosen.includes(slug)} onChange={() => toggleEvent(slug)} /><span>{event.title}</span><small>{event.category}</small></label>; })}</div>
      {hackathonChosen && <div className="wf-field wf-track-select"><span>Hackathon track</span><select value={track} onChange={e => setTrack(e.target.value)}><option value="">Choose one track</option>{hackathonTracks.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}</select>{errors.track && <small role="alert">{errors.track}</small>}</div>}
      {selectedItems.length > 0 && <label className="wf-field wf-team-field"><span>Team name <i>(if registering as a team)</i></span><input value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="Optional" /></label>}
      <label className="wf-terms"><input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} /><span>I have reviewed the available details and understand that missing information will be confirmed by organizers.</span></label>{errors.terms && <small className="wf-form-error" role="alert">{errors.terms}</small>}{errors.events && <small className="wf-form-error" role="alert">{errors.events}</small>}
      <div className="wf-form-actions"><button className="wf-secondary-button" onClick={() => setStep(1)}>← Back to details</button><button className="wf-primary-button" onClick={advanceEvents}>Review registration <span>→</span></button></div>
    </section>}
    {step === 3 && <section className="wf-payment-step">{registrationId ? <><div className="wf-payment-mark">REGISTRATION SAVED</div><h2>You’re on the roster.</h2><p className="wf-payment-note">Your registration request has been saved. Payment is not collected by this page; follow the organizer’s official instructions for any event fees.</p><div className="wf-registration-reference"><span>CONFIRMATION CODE</span><b>{registrationId}</b></div><Link className="wf-primary-button" href="/planets/mercury">Explore more events <span>↗</span></Link></> : <><div className="wf-payment-mark">03 / FINAL REVIEW</div><h2>Review your choices</h2><p className="wf-payment-note">Your registration will be saved to your signed-in Firebase account. No payment is collected here.</p><div className="wf-review-grid"><div><span>PARTICIPANT</span><b>{details.name}</b><small>{details.email}</small></div><div><span>COLLEGE</span><b>{details.college}</b><small>{details.year}</small></div><div><span>SELECTED EVENTS</span><b>{selectedItems.length} {selectedItems.length === 1 ? "event" : "events"}</b><small>{selectedItems.map(event => event.title).join(" · ")}</small></div>{track && <div><span>HACKATHON TRACK</span><b>{track}</b><small>{hackathonTracks.find(item => item.name === track)?.coordinator}</small></div>}</div>{submitError && <small className="wf-form-error" role="alert">{submitError}</small>}<div className="wf-form-actions"><button className="wf-secondary-button" onClick={() => setStep(2)}>← Edit event choices</button><button className="wf-primary-button" onClick={submitRegistration} disabled={saving}>{saving ? "Saving…" : "Submit registration"}<span>↗</span></button></div></>}</section>}
  </div>;
}
