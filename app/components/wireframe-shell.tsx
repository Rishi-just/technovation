import Link from "next/link";

const links = [
  ["Events", "/events"],
  ["Hackathon", "/hackathon"],
  ["Schedule", "/schedule"],
  ["Sponsors", "/sponsors"],
  ["About", "/about"],
] as const;

export function WireframeHeader() {
  return <header className="wf-header">
    <Link className="wf-brand" href="/">T<span>·</span> TECHNOVATION</Link>
    <nav className="wf-desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="wf-register-link" href="/register">Register <span>↗</span></Link>
    <details className="wf-mobile-menu"><summary aria-label="Open menu">☰</summary><nav aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/register">Register</Link></nav></details>
  </header>;
}

export function WireframeFooter() {
  return <footer className="wf-footer"><Link className="wf-brand" href="/">T<span>·</span> TECHNOVATION</Link><span>Career Point University · TECHNOVATION 2026</span><nav><Link href="/events">Events</Link><Link href="/schedule">Schedule</Link><Link href="/sponsors">Sponsors</Link><Link href="/resources/team">Team</Link><Link href="/resources/accommodation">Accommodation</Link><Link href="/resources/faq">FAQ</Link><Link href="/resources/gallery">Gallery</Link><Link href="/resources/login">Login</Link></nav></footer>;
}

export function WireframeShell({ children }: { children: React.ReactNode }) {
  return <div className="wireframe-page"><WireframeHeader />{children}<WireframeFooter /></div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="wf-eyebrow">{children}</span>;
}

