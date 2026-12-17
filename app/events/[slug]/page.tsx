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
  const scheduleSummary = [event.date, event.time, event.venue].filter(Boolean).join(" · ") || "To be announced";
  const feeSummary = [
    event.feeIndividual && event.feeIndividual !== "NA" ? `Individual: ${event.feeIndividual}` : null,
    event.feeTeam ? `Team: ${event.feeTeam}` : null,
  ].filter(Boolean).join(" · ") || "To be announced";
  return <WireframeShell><main className="wf-content">
    <Link className="wf-back-link" href={`/events?category=${encodeURIComponent(event.category)}`}>← Back to {event.category}</Link>
    <section className={`wf-detail-hero ${event.category === "Technical Events" ? "ember" : "ice"}`}><span className="wf-orbit wf-orbit-one"/><span className="wf-orbit wf-orbit-two"/><div><Eyebrow>{event.category} · {event.school}</Eyebrow><h1>{event.title}</h1><p>{event.summary}</p></div><span className="wf-detail-planet"/></section>
    <div className="wf-detail-layout"><section className="wf-detail-main">
      <div className="wf-detail-meta"><div><span>SCHOOL · CLUB</span><b>{event.school} · {event.club}</b></div><div><span>DATE · TIME · VENUE</span><b>{scheduleSummary}</b></div><div><span>FEES · PRIZE MONEY</span><b>{feeSummary}{event.prizeMoney ? ` · ${event.prizeMoney}` : ""}</b></div></div>
      <h2>Event information</h2>
      {event.tracks && <div className="wf-track-grid">{event.tracks.map(track => <div className="wf-track-card" key={track}><span>TRACK</span><h3>{track}</h3><p>Entry track for this event.</p></div>)}</div>}
      <details className="wf-accordion" open><summary>Overview <span>−</span></summary><p>{event.summary}</p></details>
      <details className="wf-accordion"><summary>Registration fees <span>＋</span></summary><p>{feeSummary}</p></details>
      <details className="wf-accordion"><summary>Date, time and venue <span>＋</span></summary><p>{scheduleSummary}</p></details>
      <details className="wf-accordion"><summary>Prize money <span>＋</span></summary><p>{event.prizeMoney || "Prize details will be announced by the organizing club."}</p></details>
      <details className="wf-accordion"><summary>Coordinator &amp; club <span>＋</span></summary><p>{`Organized by ${event.club} (${event.school}). Faculty coordinator: ${event.coordinator}.`}</p></details>
      <div className="wf-button-row">
        <Link className="wf-primary-button" href={`/register?event=${eventSlug(event.title)}`}>Register for this event <span>↗</span></Link>
        {event.proposalUrl && <a className="wf-outline-button" href={event.proposalUrl} target="_blank" rel="noreferrer">View event proposal <span>↗</span></a>}
      </div>
    </section><aside className="wf-detail-aside"><Eyebrow>AT A GLANCE</Eyebrow><h2>{event.title}</h2><p>{event.category}</p><div className="wf-coordinator"><span>SCHOOL</span><b>{event.school}</b></div><div className="wf-coordinator"><span>ORGANIZING CLUB</span><b>{event.club}</b></div><div className="wf-coordinator"><span>FACULTY COORDINATOR</span><b>{event.coordinator}</b></div><p className="wf-data-note">Schedule: {scheduleSummary}</p></aside></div>
    {related.length > 0 && <section className="wf-related"><Eyebrow>MORE IN {event.category.toUpperCase()}</Eyebrow><div className="wf-event-grid">{related.map(item => <Link key={item.title} className="wf-event-card" href={eventSlug(item.title) === "grand-hackathon" ? "/hackathon" : `/events/${eventSlug(item.title)}`}><span className="wf-card-index">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="wf-card-link">EXPLORE EVENT <b>↗</b></span></Link>)}</div></section>}
  </main></WireframeShell>;
}
