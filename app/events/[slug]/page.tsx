import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventSlug, events, findEvent } from "../../../lib/events";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

const eventArtwork: Record<string, string> = {
  "Project Expo": "/images/event-artwork/project-expo.png",
  "Grand Hackathon": "/images/event-artwork/grand-hackathon.svg",
  "Data Tycoon (Business Analytics & Data Visualization)": "/images/event-artwork/data-tycoon.png",
  "Robotic Innovation Challenge": "/images/event-artwork/robotic-innovation.png",
  "Bug Hunt & Code Auditor": "/images/event-artwork/bug-hunt-code-auditor.svg",
  "Workshop on Innovative Techniques of Arts: Clay Art Competition (“Art of Expression Workshop” with Exhibition-cum-Sale)": "/images/event-artwork/art-of-expression.svg",
  "Capture the Flag (Cyber Security & Blockchain)": "/images/event-artwork/capture-the-flag.svg",
  "E-Sports Tournament": "/images/event-artwork/e-sports-tournament.svg",
  "Global Mathematics Challenge": "/images/event-artwork/global-mathematics-challenge.svg",
  "Science Quiz": "/images/event-artwork/science-quiz.svg",
  "Pitch Perfect 2027": "/images/event-artwork/pitch-perfect-2027.svg",
  "Hands-on Work Expo – Sports Taping & Cupping": "/images/event-artwork/hands-on-work-expo.svg",
  "Space Tech Exhibition": "/images/event-artwork/space-tech-exhibition.svg",
  "CineCraft 360 – Spot the Vision, Edit the Magic": "/images/event-artwork/cinecraft-360.svg",
  "Rangmanch 2027": "/images/event-artwork/rangmanch-2027.svg",
  "Farm King": "/images/event-artwork/farm-king.svg",
  "Escape Room (City Escape)": "/images/event-artwork/escape-room-city-escape.svg",
  "BGMI Air Battleship": "/images/event-artwork/bgmi-air-battleship.svg",
  "Technovation Mafia": "/images/event-artwork/technovation-mafia.svg",
  "1st Career Point University Legislative Drafting Competition": "/images/event-artwork/legislative-drafting.svg",
  "Mock Parliament": "/images/event-artwork/mock-parliament.svg",
  "One Nation One Election": "/images/event-artwork/one-nation-one-election.png",
};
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
    "BGMI Squad (TPP)": "🎮",
    "AI": "🤖",
    "Technology Driven Solutions": "⚙️",
    "Sustainable Development": "🌱",
    "Interdisciplinary Research": "🔗",
    "Blockchain": "⛓️",
    "Ethical Hacking": "🛡️",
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
    "BGMI Squad (TPP)": "Online Squad TPP battle royale championship",
    "AI": "Artificial intelligence & machine learning research",
    "Technology Driven Solutions": "Applied tech for real-world problems",
    "Sustainable Development": "Green tech & sustainable innovation",
    "Interdisciplinary Research": "Cross-domain collaborative research",
    "Blockchain": "Distributed ledger & crypto security challenges",
    "Ethical Hacking": "Penetration testing & vulnerability assessment",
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
  const artwork = eventArtwork[event.title];
  const schedule = [event.date, event.time, event.venue].filter(Boolean).join(" · ") || "To be announced";
  const fees = [event.individualFee && `Individual: ${event.individualFee}`, event.teamFee && `Team: ${event.teamFee}`].filter(Boolean).join(" · ") || "To be announced";
  const prizeItems = event.prizes ? event.prizes.split(" · ").map(item => item.trim()).filter(Boolean) : [];
  const coordinatorEmails = event.coordinatorEmail ? event.coordinatorEmail.split(";").map(e => e.trim()).filter(Boolean) : [];
  const coordinatorNames = event.coordinator ? event.coordinator.split(/\s*;\s*|\s+&\s+/).map(name => name.trim()).filter(Boolean) : [];
  return <WireframeShell><main className="wf-content wf-event-page">
    <Link className="wf-back-link" href={`/events?category=${encodeURIComponent(event.category)}`}>← Back to {event.category}</Link>
    <section className={`wf-detail-hero ${event.category === "Technical Events" ? "ember" : "ice"}`}>{!artwork && <><span className="wf-orbit wf-orbit-one"/><span className="wf-orbit wf-orbit-two"/></>}<div><Eyebrow>{event.category} · EVENT PROFILE</Eyebrow><h1>{event.title}</h1><p>{event.summary || "Event information will be added as organizers confirm it."}</p></div>{artwork ? <img className={`wf-event-art ${event.title === "Robotic Innovation Challenge" ? "wf-robotics-art" : event.title === "Rangmanch 2027" ? "wf-rangmanch-art" : event.title === "One Nation One Election" ? "wf-one-nation-art" : ""}`} src={artwork} alt={`${event.title} artwork`} /> : <span className="wf-detail-planet"/>}</section>
    <div className="wf-detail-layout"><section className="wf-detail-main">
      <div className="wf-detail-meta"><div><span>CATEGORY</span><b>{event.category}</b></div><div><span>DATE · TIME · VENUE</span><b>{schedule}</b></div><div><span>REGISTRATION FEE</span><b>{fees}</b></div></div>
      <h2>Event information</h2>
      <details className="wf-accordion" open><summary>Overview <span>−</span></summary><p>{event.summary || "The event overview will be published when the organizer confirms the format and participation details."}</p></details>
      <details className="wf-accordion" open={prizeItems.length > 0}><summary>Prizes <span>{prizeItems.length > 0 ? "−" : "＋"}</span></summary>{prizeItems.length > 0 ? <div className="wf-prize-list">{prizeItems.map((item, idx) => <div key={idx} className="wf-prize-item"><span className="wf-prize-dot" aria-hidden="true">◆</span><b>{item}</b></div>)}</div> : <p>Prize information will be announced by the event coordinator.</p>}</details>
      <details className="wf-accordion" open={Boolean(event.rules?.length)}><summary>Rules and eligibility <span>{event.rules?.length ? "−" : "＋"}</span></summary>{(event.eligibility || event.teamSize || event.rounds || event.rules?.length || event.judgingCriteria) ? <div className="wf-guideline-body">
        {(event.eligibility || event.teamSize || event.rounds || event.judgingCriteria) && <div className="wf-guideline-meta">
          {event.eligibility && <div><span>ELIGIBILITY</span><b>{event.eligibility}</b></div>}
          {event.teamSize && <div><span>TEAM SIZE</span><b>{event.teamSize}</b></div>}
          {event.rounds && <div><span>FORMAT & ROUNDS</span><b>{event.rounds}</b></div>}
          {event.judgingCriteria && <div><span>JUDGING CRITERIA</span><b>{event.judgingCriteria}</b></div>}
        </div>}
        {event.rules && event.rules.length > 0 && <ul className="wf-guideline-list">{event.rules.map((rule, idx) => <li key={idx}>{rule}</li>)}</ul>}
      </div> : <p>Rules and eligibility details will be announced by the event coordinator.</p>}</details>
      <details className="wf-accordion"><summary>Coordinator <span>＋</span></summary><div className="wf-guideline-body">
        <p>{event.coordinator ? `Faculty coordinator: ${event.coordinator}.` : "Coordinator details will be announced soon."}</p>
        {coordinatorEmails.length > 0 && <div className="wf-email-row">{coordinatorEmails.map(email => <a key={email} className="wf-email-link" href={`mailto:${email}`}>{email}</a>)}</div>}
      </div></details>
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
    </section><aside className="wf-detail-aside"><Eyebrow>AT A GLANCE</Eyebrow><h2>{event.title}</h2><p>{[event.category, event.level, event.mode].filter(Boolean).join(" · ")}</p>{event.teamSize && <div className="wf-coordinator"><span>TEAM SIZE</span><b>{event.teamSize}</b></div>}{event.coordinator && <div className="wf-coordinator"><span>FACULTY COORDINATOR</span>{event.coordinatorPhones ? <div className="wf-coordinator-phones">{coordinatorNames.map(name => <div key={name}><b>{name}</b>{event.coordinatorPhones?.[name] && <a href={`tel:${event.coordinatorPhones[name]}`}>{event.coordinatorPhones[name]}</a>}</div>)}</div> : <b>{event.coordinator}</b>}{coordinatorEmails.length > 0 && <div className="wf-email-row">{coordinatorEmails.map(email => <a key={email} className="wf-email-link" href={`mailto:${email}`}>{email}</a>)}</div>}</div>}{prizeItems.length > 0 && <div className="wf-prize-box"><span>PRIZES & AWARDS</span><div className="wf-prize-pills">{prizeItems.map((item, idx) => <b key={idx}>{item}</b>)}</div></div>}<p className="wf-data-note">Only details included in the current event plan are shown. Other information will appear when confirmed.</p></aside></div>
    {related.length > 0 && <section className="wf-related"><Eyebrow>MORE IN {event.category.toUpperCase()}</Eyebrow><div className="wf-event-grid">{related.map(item => <Link key={item.title} className="wf-event-card" href={`/events/${eventSlug(item.title)}`}><span className="wf-card-index">{item.category}</span><h3>{item.title}</h3><p>{item.summary || "Details to be announced."}</p><span className="wf-card-link">EXPLORE EVENT <b>↗</b></span></Link>)}</div></section>}
  </main></WireframeShell>;
}
