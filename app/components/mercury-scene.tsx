"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

type Props = {
  count: number;
  destinations: { id: string; name: string }[];
  onNavigate: (id: string) => void;
};

// The canvas artwork is drawn once per resize and reused during pointer motion.
export function drawMercury(canvas: HTMLCanvasElement, size: number, dpr: number) {
  canvas.width = canvas.height = Math.round(size * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(dpr, dpr);
  let seed = 7;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const c = size / 2, r = size / 2.6;
  const radial = (x: number, y: number, radius: number, stops: [number, string][]) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
    return gradient;
  };
  const lx = c - .5 * r, ly = c - .45 * r;
  ctx.fillStyle = radial(c, c, 1.3 * r, [[0, "rgba(255,150,80,.38)"], [.74, "rgba(255,150,80,.12)"], [1, "rgba(255,150,80,0)"]]);
  ctx.fillRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = radial(lx, ly, 1.8 * r, [[0, "#a39d96"], [1, "#605b58"]]);
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 90; i++) {
    const radius = r * (.1 + random() * .28);
    const x = c + (random() - .5) * 2 * r, y = c + (random() - .5) * 2 * r;
    const shade = random() < .5 ? "0,0,0" : "255,240,225";
    ctx.fillStyle = radial(x, y, radius, [[0, "rgba(" + shade + ",.09)"], [1, "rgba(" + shade + ",0)"]]);
    ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  }
  const craters = Array.from({ length: 650 }, () => ({
    rho: Math.sqrt(random()) * .985, angle: random() * Math.PI * 2,
    radius: r * (.011 + Math.pow(random(), 3) * .13)
  })).sort((a, b) => b.radius - a.radius);
  craters.forEach(({ rho, angle, radius }) => {
    ctx.save();
    ctx.translate(c + Math.cos(angle) * rho * r, c + Math.sin(angle) * rho * r);
    ctx.rotate(angle); ctx.scale(Math.max(.12, Math.sqrt(1 - rho * rho)), 1);
    ctx.fillStyle = radial(0, 0, radius, [[0, "rgba(20,18,18,.5)"], [.75, "rgba(30,28,28,.28)"], [1, "rgba(30,28,28,0)"]]);
    ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = Math.max(.6, radius * .12);
    ctx.strokeStyle = "rgba(255,226,192,.5)";
    ctx.beginPath(); ctx.arc(0, 0, radius * .97, -2.1 - angle, .1 - angle); ctx.stroke();
    ctx.strokeStyle = "rgba(10,8,8,.42)";
    ctx.beginPath(); ctx.arc(0, 0, radius * .97, 1 - angle, 3.1 - angle); ctx.stroke();
    ctx.restore();
  });
  ctx.fillStyle = radial(lx, ly, 2 * r, [[0, "rgba(255,185,120,.2)"], [.35, "rgba(3,4,9,.05)"], [.75, "rgba(3,4,9,.84)"], [1, "rgba(3,4,9,.97)"]]);
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
  const rim = ctx.createLinearGradient(c - r, c - r, c + .2 * r, c + .2 * r);
  rim.addColorStop(0, "rgba(255,205,155,.95)"); rim.addColorStop(1, "rgba(255,150,90,0)");
  ctx.strokeStyle = rim; ctx.lineWidth = r * .025;
  ctx.beginPath(); ctx.arc(c, c, r - r * .015, 0, Math.PI * 2); ctx.stroke();
}

export default function MercuryScene({ count, destinations, onNavigate }: Props) {
  const stars = useRef<HTMLCanvasElement>(null);
  const planet = useRef<HTMLCanvasElement>(null);
  const artwork = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const render = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sky = stars.current;
      if (sky) {
        sky.width = Math.round(w * dpr); sky.height = Math.round(h * dpr);
        const ctx = sky.getContext("2d");
        if (ctx) {
          ctx.scale(dpr, dpr);
          let seed = 21;
          const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
          for (let i = 0; i < 500; i++) {
            const x = random() * w, y = random() * h, r = .35 + random() * .85;
            ctx.fillStyle = "rgba(222,232,255," + (.15 + random() * .5) + ")";
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      const p = planet.current;
      if (p && artwork.current) drawMercury(p, artwork.current.clientWidth, dpr);
    };
    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, []);

  return <section className="mercury-live" aria-label="Mercury technical events">
    <canvas ref={stars} className="mercury-stars" aria-hidden="true" />
    <div ref={artwork} className="mercury-artwork" aria-hidden="true">
      <svg className="mercury-orbit" viewBox="0 0 300 300">
        <ellipse cx="150" cy="150" rx="130" ry="147" transform="rotate(-28 150 150)" fill="none" stroke="rgba(255,205,169,.28)" strokeWidth=".65" />
      </svg>
      <canvas ref={planet} />
    </div>
    <div className="mercury-live-copy">
      <div className="mercury-live-eyebrow"><i /> TECHNICAL EVENTS</div>
      <h1>MERCURY</h1>
      <p>Build, code, design and test ideas<br className="mercury-break" /> at the edge of technology.</p>
      <Link href="/events?category=Technical%20Events" className="mercury-live-button">EXPLORE EVENTS <span aria-hidden="true">→</span></Link>
    </div>
    <div className="mercury-live-stats">
      <div><strong>{String(count).padStart(2, "0")}</strong><span>EVENTS</span></div>
      <div><strong>TEAM</strong><span>COMPETITIONS</span></div>
      <div><strong>TECH</strong><span>INNOVATION</span></div>
    </div>
    <nav className="mercury-live-dots" aria-label="Planet navigation">
      {destinations.map(destination => <button key={destination.id} type="button"
        aria-label={"Go to " + destination.name} aria-current={destination.id === "mercury" ? "step" : undefined}
        onClick={() => onNavigate(destination.id)} />)}
    </nav>
  </section>;
}