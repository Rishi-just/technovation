import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventSlug, events, findEvent } from "../../../lib/events";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

export function generateStaticParams() {
  return events.map(event => ({ slug: eventSlug(event.title) }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const event = findEvent(params.slug);
  return { title: event ? `${event.title} · TECHNOVATION 2026` : "Event · TECHNOVATION 2026" };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = findEvent(params.slug);
  if (!event) notFound();
  const related = events.filter(item => item.category === event.category && item.title !== event.title).slice(0, 3);
  const track = event.isHackathonTrack;
  return <WireframeShell><main className="wf-content">
    <Link className="wf-back-link" href={`/events?category=${encodeURIComponent(event.category)}`}>← Back to {event.category}</Link>
    <section className={`wf-detail-hero ${event.category === "Hardware" ? "ember" : "ice"}`}><span className="wf-orbit wf-orbit-one"/><span className="wf-orbit wf-orbit-two"/><div><Eyebrow>{event.category} · EVENT PROFILE</Eyebrow><h1>{event.title}</h1><p>{event.summary || "Details for this event will be announced soon."}</p></div><span className="wf-detail-planet"/></section>
    <div className="wf-detail-layout"><section className="wf-detail-main">
      <div className="wf-detail-meta"><div><span>FORMAT</span><b>{event.format || (track ? "Grand Hackathon track" : event.summary || "Details to be announced")}</b></div><div><span>DATE · TIME · VENUE</span><b>To be announced</b></div><div><span>PRIZE POOL · TEAM SIZE</span><b>To be announced</b></div></div>
      <h2>Event information</h2>
      <details className="wf-accordion" open><summary>Overview <span>−</span></summary><p>{event.summary || "The event overview will be published when the organizer confirms the format and participation details."}</p></details>
      <details className="wf-accordion"><summary>Rules and eligibility <span>＋</span></summary><p>Rules and eligibility details will be announced by the event coordinator.</p></details>
      <details className="wf-accordion"><summary>Venue and requirements <span>＋</span></summary><p>Venue, equipment and participation requirements are still to be confirmed.</p></details>
      <details className="wf-accordion"><summary>Judging criteria <span>＋</span></summary><p>Judging criteria will be shared with participants before the event.</p></details>
      <details className="wf-accordion"><summary>Coordinator contact <span>＋</span></summary><p>{event.coordinator ? `Faculty coordinator: ${event.coordinator}.` : "Coordinator details will be announced soon."}</p></details>
      <Link className="wf-primary-button" href={`/register?event=${eventSlug(event.title)}`}>Register for this event <span>↗</span></Link>
    </section><aside className="wf-detail-aside"><Eyebrow>AT A GLANCE</Eyebrow><h2>{event.title}</h2><p>{event.category}</p>{event.coordinator && <div className="wf-coordinator"><span>FACULTY COORDINATOR</span><b>{event.coordinator}</b></div>}<p className="wf-data-note">Date, venue, prize and team details have not been provided yet.</p></aside></div>
    {related.length > 0 && <section className="wf-related"><Eyebrow>MORE IN {event.category.toUpperCase()}</Eyebrow><div className="wf-event-grid">{related.map(item => <Link key={item.title} className="wf-event-card" href={`/events/${eventSlug(item.title)}`}><span className="wf-card-index">{item.category}</span><h3>{item.title}</h3><p>{item.summary || "Details to be announced."}</p><span className="wf-card-link">EXPLORE EVENT <b>↗</b></span></Link>)}</div></section>}
  </main></WireframeShell>;
}
