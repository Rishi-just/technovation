import { Metadata } from "next";
import Link from "next/link";
import { eventSlug, events, hackathonTracks } from "../../lib/events";
import { Eyebrow, WireframeShell } from "../components/wireframe-shell";

export const metadata: Metadata = { title: "Grand Hackathon · TECHNOVATION 2026" };

export default function HackathonPage() {
  const related = events.filter(event => ["Ideathon (Innovate X)", "Nano Quest"].includes(event.title));
  return <WireframeShell><main className="wf-content">
    <Link className="wf-back-link" href="/events?category=Innovation%20Challenges">← Back to Innovation Challenges</Link>
    <section className="wf-detail-hero hackathon"><span className="wf-orbit wf-orbit-one"/><span className="wf-orbit wf-orbit-two"/><div><Eyebrow>INNOVATION CHALLENGES · 24 HOURS</Eyebrow><h1>Grand Hackathon</h1><p>Main hackathon, track-wise · Pitching on Day 2</p><Link className="wf-primary-button" href="/register?event=grand-hackathon-24-hr">Register for the hackathon <span>↗</span></Link></div><span className="wf-detail-planet"/></section>
    <div className="wf-detail-meta wf-hackathon-meta"><div><span>DATE · TIME · VENUE</span><b>To be announced</b></div><div><span>PRIZE POOL</span><b>To be announced</b></div><div><span>FACULTY COORDINATOR</span><b>Mr. Deepak Mahawar</b></div></div>
    <section className="wf-section-block"><div className="wf-section-heading"><div><Eyebrow>SEVEN WAYS TO BUILD</Eyebrow><h2>Choose a track</h2></div><p>Each track has its own faculty coordinator.</p></div><div className="wf-track-grid">{hackathonTracks.map((track, index) => <Link className="wf-track-card" key={track.name} href={`/events/${eventSlug(track.name)}`}><span>TRACK {String(index + 1).padStart(2, "0")}</span><h3>{track.name}</h3><p>Grand Hackathon · 24-hour challenge</p><b>{track.coordinator}</b><i>↗</i></Link>)}</div></section>
    <Link className="wf-primary-button wf-wide-cta" href="/register?event=grand-hackathon-24-hr">Register for the hackathon <span>↗</span></Link>
    <section className="wf-related"><Eyebrow>ALSO IN INNOVATION CHALLENGES</Eyebrow><div className="wf-event-grid">{related.map(event => <Link key={event.title} className="wf-event-card" href={`/events/${eventSlug(event.title)}`}><span className="wf-card-index">{event.category}</span><h3>{event.title}</h3><p>{event.summary}</p><span className="wf-card-link">EXPLORE EVENT <b>↗</b></span></Link>)}</div></section>
  </main></WireframeShell>;
}
