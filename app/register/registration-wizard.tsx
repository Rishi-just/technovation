"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { eventCategories, eventSlug, events, EventCategory, hackathonTracks } from "../../lib/events";

type FormDetails = { name: string; email: string; phone: string; college: string; year: string };
const emptyDetails: FormDetails = { name: "", email: "", phone: "", college: "", year: "" };

export default function RegistrationWizard({ initialEvent }: { initialEvent: string }) {
  const initial = useMemo(() => events.find(event => eventSlug(event.title) === initialEvent), [initialEvent]);
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [category, setCategory] = useState<EventCategory | "All categories">(initial?.category ?? "Hardware");
  const [chosen, setChosen] = useState<string[]>(initial ? [eventSlug(initial.title)] : []);
  const [track, setTrack] = useState(initial?.isHackathonTrack ? initial.title : "");
  const [teamName, setTeamName] = useState("");
  const [terms, setTerms] = useState(false);
  const [search, setSearch] = useState("");
  const filteredEvents = events.filter(event => (category === "All categories" || event.category === category) && event.title.toLowerCase().includes(search.toLowerCase()));
  const selectedItems = chosen.map(slug => events.find(event => eventSlug(event.title) === slug)).filter((event): event is (typeof events)[number] => Boolean(event));
  const hackathonChosen = chosen.includes(eventSlug("Grand Hackathon (24-hr)"));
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

  return <div className="wf-registration-card">
    <div className="wf-steps" aria-label="Registration progress">{["Details", "Events", "Payment"].map((label, index) => <div className={step === index + 1 ? "active" : step > index + 1 ? "complete" : ""} key={label}><span>{step > index + 1 ? "✓" : index + 1}</span>{label}</div>)}</div>
    {step === 1 && <form className="wf-form" onSubmit={submitDetails} noValidate><div className="wf-form-grid">
      {([ ["name", "Full name", "text"], ["email", "Email", "email"], ["phone", "Phone", "tel"], ["college", "College", "text"], ["year", "Year / branch", "text"] ] as const).map(([field, label, type]) => <label className="wf-field" key={field}><span>{label}</span><input type={type} autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : "off"} value={details[field]} onChange={e => updateDetail(field, e.target.value)} aria-invalid={Boolean(errors[field])} />{errors[field] && <small role="alert">{errors[field]}</small>}</label>)}
    </div><button className="wf-primary-button" type="submit">Continue to events <span>→</span></button></form>}
    {step === 2 && <section className="wf-form wf-event-selection"><div className="wf-field"><span>Select events <i>(51 available)</i></span><select value={category} onChange={e => setCategory(e.target.value as EventCategory | "All categories")}><option>All categories</option>{eventCategories.map(item => <option key={item.name}>{item.name}</option>)}</select></div><label className="wf-search wf-registration-search"><span aria-hidden="true">⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find an event" aria-label="Find an event" /></label>
      <div className="wf-checkbox-list">{filteredEvents.map(event => { const slug = eventSlug(event.title); return <label key={slug} className="wf-checkbox-row"><input type="checkbox" checked={chosen.includes(slug)} onChange={() => toggleEvent(slug)} /><span>{event.title}</span><small>{event.category}</small></label>; })}</div>
      {hackathonChosen && <div className="wf-field wf-track-select"><span>Hackathon track</span><select value={track} onChange={e => setTrack(e.target.value)}><option value="">Choose one track</option>{hackathonTracks.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}</select>{errors.track && <small role="alert">{errors.track}</small>}</div>}
      {selectedItems.length > 0 && <label className="wf-field wf-team-field"><span>Team name <i>(if registering as a team)</i></span><input value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="Optional" /></label>}
      <label className="wf-terms"><input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} /><span>I understand event dates, rules and fees are still to be confirmed.</span></label>{errors.terms && <small className="wf-form-error" role="alert">{errors.terms}</small>}{errors.events && <small className="wf-form-error" role="alert">{errors.events}</small>}
      <div className="wf-form-actions"><button className="wf-secondary-button" onClick={() => setStep(1)}>← Back to details</button><button className="wf-primary-button" onClick={advanceEvents}>Continue to payment <span>→</span></button></div>
    </section>}
    {step === 3 && <section className="wf-payment-step"><div className="wf-payment-mark">03</div><h2>Review your choices</h2><p className="wf-payment-note">Payment details are not available yet. No registration or payment has been submitted.</p><div className="wf-review-grid"><div><span>PARTICIPANT</span><b>{details.name}</b><small>{details.email}</small></div><div><span>COLLEGE</span><b>{details.college}</b><small>{details.year}</small></div><div><span>SELECTED EVENTS</span><b>{selectedItems.length} {selectedItems.length === 1 ? "event" : "events"}</b><small>{selectedItems.map(event => event.title).join(" · ")}</small></div>{track && <div><span>HACKATHON TRACK</span><b>{track}</b><small>{hackathonTracks.find(item => item.name === track)?.coordinator}</small></div>}</div><div className="wf-payment-unavailable"><span>PAYMENT PORTAL · COMING SOON</span><p>Dates, fees and the official payment service will be added when confirmed by the organizers.</p></div><div className="wf-form-actions"><button className="wf-secondary-button" onClick={() => setStep(2)}>← Edit event choices</button><Link className="wf-text-button" href="/events">Browse more events ↗</Link></div></section>}
  </div>;
}
