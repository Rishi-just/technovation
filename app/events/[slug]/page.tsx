import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventSlug, events, findEvent } from "../../../lib/events";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

const REGISTRATION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSei1FdEDtHm3D1pI7NWT1mhGGAXCu6kqyjizEc1Nxt9FpYwWQ/viewform";

function getTrackIcon(track: string) {
  const icons: Record<string, string> = {
    "Software": "💻",
    "IoT": "📡",
    "Not-IoT Hardware": "🔧",
    "Management": "📋",
    "Science": "🔬",
    "Others": "✨",
    "Robotic Arm": "🦾",
    "RoboWar": "⚔️",
    "Robo Social Application": "🤖",
    "Drones": "🚁",
    "Industrial Automation": "🏭",
    "AI Powered Robo": "🧠",
    "Robo Football": "⚽",
    "AgriTech": "🌾",
    "HealthTech": "🏥",
    "FinTech": "💰",
    "Renewable Energy": "☀️",
    "EdTech": "📚",
    "BioTech": "🧬",
    "PUBG Mobile": "📱",
    "Counter-Strike 2": "🎮",
    "AI": "🤖",
    "Technology Driven Solutions": "⚙️",
    "Sustainable Development": "🌱",
    "Interdisciplinary Research": "🔗",
    "Blockchain": "⛓️",
    "Ethical Hacking": "🛡️",
    "Polarization Demo": "🔬",
    "Hybrid Quantum Sensor": "📊",
    "LED Qubit Model": "💡",
    "Laser BB84": "🔬",
    "Sensor Anomaly Dashboard": "📈",
  };
  return icons[track] || "📌";
}

function getTrackDescription(track: string) {
  const desc: Record<string, string> = {
    "Software": "Applications, web & mobile development",
    "IoT": "Connected devices & sensor networks",
    "Not-IoT Hardware": "Mechanical, electrical & embedded systems",
    "Management": "Project planning, strategy & operations",
    "Science": "Research, experiments & scientific innovation",
    "Others": "Cross-disciplinary & emerging domains",
    "Robotic Arm": "Design and control of articulated manipulators",
    "RoboWar": "Combat robotics & battle bots competition",
    "Robo Social Application": "Robots for social interaction & assistance",
    "Drones": "UAV design, navigation & aerial robotics",
    "Industrial Automation": "Factory automation & process control systems",
    "AI Powered Robo": "Machine learning driven autonomous robots",
    "Robo Football": "Autonomous soccer-playing robots",
    "AgriTech": "Smart farming, precision agriculture & food tech",
    "HealthTech": "Digital health, med-tech & wellness solutions",
    "FinTech": "Financial innovation, payments & blockchain finance",
    "Renewable Energy": "Clean energy systems & sustainability tech",
    "EdTech": "Learning platforms, AI tutors & educational tools",
    "BioTech": "Biotechnology, genomics & life sciences",
    "PUBG Mobile": "Battle royale mobile gaming tournament",
    "Counter-Strike 2": "Tactical FPS competitive gaming",
    "AI": "Artificial intelligence & machine learning research",
    "Technology Driven Solutions": "Applied tech for real-world problems",
    "Sustainable Development": "Green tech & sustainable innovation",
    "Interdisciplinary Research": "Cross-domain collaborative research",
    "Blockchain": "Distributed ledger & crypto security challenges",
    "Ethical Hacking": "Penetration testing & vulnerability assessment",
    "Polarization Demo": "Quantum optics & polarization experiments",
    "Hybrid Quantum Sensor": "Quantum-enhanced sensing technologies",
    "LED Qubit Model": "Quantum computing with LED-based qubits",
    "Laser BB84": "Quantum key distribution with laser systems",
    "Sensor Anomaly Dashboard": "Real-time quantum sensor monitoring",
  };
  return desc[track] || "Innovation track";
}

export function generateStaticParams() {
  return events.map(event => ({ slug: eventSlug(event.title) }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const event = findEvent(params.slug);
  return { title: event ? `${event.title} · TECHNOVATION 2027` : "Event · TECHNOVATION 2027" };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = findEvent(params.slug);
  if (!event) notFound();
  const related = events.filter(item => item.category === event.category && item.title !== event.title).slice(0, 3);
  const schedule = [event.date, event.time, event.venue].filter(Boolean).join(" · ") || "To be announced";
  const fees = [event.individualFee && `Individual: ${event.individualFee}`, event.teamFee && `Team: ${event.teamFee}`].filter(Boolean).join(" · ") || "To be announced";
  return <WireframeShell><main className="wf-content">
    <Link className="wf-back-link" href={`/events?category=${encodeURIComponent(event.category)}`}>← Back to {event.category}</Link>
    <section className={`wf-detail-hero ${event.category === "Technical Events" ? "ember" : "ice"}`}><span className="wf-orbit wf-orbit-one"/><span className="wf-orbit wf-orbit-two"/><div><Eyebrow>{event.category} · EVENT PROFILE</Eyebrow><h1>{event.title}</h1><p>{event.summary || "Event information will be added as organizers confirm it."}</p></div><span className="wf-detail-planet"/></section>
    <div className="wf-detail-layout"><section className="wf-detail-main">
      <div className="wf-detail-meta"><div><span>CATEGORY</span><b>{event.category}</b></div><div><span>DATE · TIME · VENUE</span><b>{schedule}</b></div><div><span>REGISTRATION FEE</span><b>{fees}</b></div></div>
      <h2>Event information</h2>
      <details className="wf-accordion" open><summary>Overview <span>−</span></summary><p>{event.summary || "The event overview will be published when the organizer confirms the format and participation details."}</p></details>
      <details className="wf-accordion"><summary>Prizes <span>＋</span></summary><p>{event.prizes || "Prize information will be announced by the event coordinator."}</p></details>
      <details className="wf-accordion"><summary>Rules and eligibility <span>＋</span></summary><p>Rules and eligibility details will be announced by the event coordinator.</p></details>
      <details className="wf-accordion"><summary>Coordinator <span>＋</span></summary><p>{event.coordinator ? `Faculty coordinator: ${event.coordinator}.` : "Coordinator details will be announced soon."}</p></details>
      {event.tracks && event.tracks.length > 0 && (
        <details className="wf-accordion open"><summary>Tracks <span>−</span></summary>
          <div className="wf-track-grid">
            {event.tracks.map((track, i) => (
              <div key={i} className="wf-track-card">
                <span className="wf-track-icon">{getTrackIcon(track)}</span>
                <span className="wf-track-name">{track}</span>
                <span className="wf-track-desc">{getTrackDescription(track)}</span>
              </div>
            ))}
          </div>
        </details>
      )}
      <a className="wf-primary-button" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Register <span>↗</span></a>
    </section><aside className="wf-detail-aside"><Eyebrow>AT A GLANCE</Eyebrow><h2>{event.title}</h2><p>{event.category}</p>{event.coordinator && <div className="wf-coordinator"><span>FACULTY COORDINATOR</span><b>{event.coordinator}</b></div>}{event.prizes && <div className="wf-coordinator"><span>PRIZES</span><b>{event.prizes}</b></div>}<p className="wf-data-note">Only details included in the current event plan are shown. Other information will appear when confirmed.</p></aside></div>
    {related.length > 0 && <section className="wf-related"><Eyebrow>MORE IN {event.category.toUpperCase()}</Eyebrow><div className="wf-event-grid">{related.map(item => <Link key={item.title} className="wf-event-card" href={`/events/${eventSlug(item.title)}`}><span className="wf-card-index">{item.category}</span><h3>{item.title}</h3><p>{item.summary || "Details to be announced."}</p><span className="wf-card-link">EXPLORE EVENT <b>↗</b></span></Link>)}</div></section>}
  </main></WireframeShell>;
}
