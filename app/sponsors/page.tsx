import { Metadata } from "next";
import { Eyebrow, WireframeShell } from "../components/wireframe-shell";

export const metadata: Metadata = { title: "Sponsors · TECHNOVATION 2027" };

export default function SponsorsPage() {
  return <WireframeShell><main className="wf-content"><section className="wf-page-intro"><Eyebrow>POWERING THE NEXT IDEA</Eyebrow><h1>Sponsors</h1><p>We’ll share the TECHNOVATION 2027 partner lineup as soon as it is confirmed.</p></section><section className="wf-sponsor-board"><div className="wf-sponsor-glow"/><div className="wf-sponsor-copy"><span>PARTNER ANNOUNCEMENTS · IN PROGRESS</span><h2>Great things are built together.</h2><p>Sponsor names and logos will appear here after confirmation by the organizers.</p></div><div className="wf-sponsor-grid" aria-label="Sponsor logo grid pending confirmation">{Array.from({ length: 6 }, (_, index) => <div key={index}><span>PARTNER</span><b>TO BE ANNOUNCED</b></div>)}</div></section></main></WireframeShell>;
}
