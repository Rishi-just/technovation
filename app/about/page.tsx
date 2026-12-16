import { Metadata } from "next";
import Link from "next/link";
import { eventCategories } from "../../lib/events";
import { Eyebrow, WireframeShell } from "../components/wireframe-shell";

export const metadata: Metadata = { title: "About · TECHNOVATION 2026" };

export default function AboutPage() {
  return <WireframeShell><main className="wf-content">
    <section className="wf-about-hero"><Eyebrow>CAREER POINT UNIVERSITY PRESENTS</Eyebrow><h1>TECHNOVATION<br/><em>2026</em></h1><p>A multi-dimensional tech fest where ideas, technology and creativity find their orbit.</p><div className="wf-stat-row"><div><b>51</b><span>EVENTS</span></div><div><b>06</b><span>CATEGORIES</span></div><div><b>07</b><span>HACKATHON TRACKS</span></div></div><div className="wf-button-row"><Link className="wf-primary-button" href="/register">Register now <span>↗</span></Link><Link className="wf-outline-button" href="/events">Explore events <span>↗</span></Link></div></section>
    <section className="wf-section-block"><div className="wf-section-heading"><div><Eyebrow>ABOUT THE FEST</Eyebrow><h2>Build beyond the ordinary.</h2></div><p>Meet makers, thinkers and future-shapers through hands-on challenges, technical showcases and campus-wide celebrations.</p></div><div className="wf-about-panels"><article><span>01 / PURPOSE</span><h3>Ideas into action</h3><p>Explore practical challenges in hardware, software, research, innovation and creative technology.</p></article><article><span>02 / EXPERIENCE</span><h3>One festival, many worlds</h3><p>Compete, collaborate, learn and celebrate across events designed for different interests and disciplines.</p></article></div></section>
    <section className="wf-section-block"><div className="wf-section-heading"><div><Eyebrow>EVENTS BY CATEGORY</Eyebrow><h2>Choose your arena.</h2></div><Link className="wf-text-button" href="/events">All 51 events ↗</Link></div><div className="wf-category-grid">{eventCategories.map((item, i) => <Link className="wf-category-card" href={`/events?category=${encodeURIComponent(item.name)}`} key={item.name}><span>0{i + 1} · {item.count} EVENTS</span><h3>{item.name}</h3><b>Explore category ↗</b></Link>)}</div></section>
    <section className="wf-section-block"><div className="wf-section-heading"><div><Eyebrow>FESTIVAL HIGHLIGHTS</Eyebrow><h2>Big ideas. Shared moments.</h2></div></div><div className="wf-highlight-grid"><Link href="/hackathon"><span>24-HOUR BUILD</span><h3>Grand Hackathon</h3><p>Seven tracks, with pitching on Day 2.</p><b>Explore tracks ↗</b></Link><Link href="/events/startup-conclave-with-msme"><span>INNOVATION · INDUSTRY</span><h3>Startup Conclave</h3><p>With MSME.</p><b>Explore event ↗</b></Link><Link href="/events/musical-evening"><span>CULTURE · COMMUNITY</span><h3>Musical Evening</h3><p>The festival’s cultural night.</p><b>Explore event ↗</b></Link></div></section>
    <section className="wf-bottom-banner"><div><Eyebrow>PLAN YOUR VISIT</Eyebrow><h2>Three days. One shared orbit.</h2><p>Dates, campus details and the full program will be published once confirmed.</p></div><Link className="wf-outline-button" href="/schedule">View schedule ↗</Link></section>
  </main></WireframeShell>;
}
