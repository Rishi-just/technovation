import Link from "next/link";

const links = [
  ["Events", "/events"],
  ["About", "/about"],
] as const;

const REGISTRATION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSei1FdEDtHm3D1pI7NWT1mhGGAXCu6kqyjizEc1Nxt9FpYwWQ/viewform";

export function WireframeHeader() {
  return <header className="wf-header">
    <Link className="wf-brand" href="/"><img className="wf-brand-mark" src="/images/career-point-university.svg" alt="Career Point University" /><span>·</span> TECHNOVATION</Link>
    <nav className="wf-desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <a className="wf-register-link" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Register <span>↗</span></a>
    <details className="wf-mobile-menu"><summary aria-label="Open menu">☰</summary><nav aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<a className="wf-text-button" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Register <span>↗</span></a></nav></details>
  </header>;
}

export function WireframeFooter() {
  return <footer className="wf-footer"><span className="wf-designer-credit">Designed by <span>Kanak</span>, <span>Rishi</span>, <span>Shivansh</span>, <span>Jatin</span> and <span>Milind</span></span><span>Career Point University · TECHNOVATION 2027</span><nav><Link href="/events">Events</Link><Link href="/resources/faq">FAQ</Link></nav></footer>;
}

export function WireframeShell({ children }: { children: React.ReactNode }) {
  return <div className="wireframe-page"><WireframeHeader />{children}<WireframeFooter /></div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="wf-eyebrow">{children}</span>;
}

