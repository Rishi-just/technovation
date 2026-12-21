"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { drawMercury } from "./mercury-scene";
import EarthGlobe from "./earth-globe";

type Destination = { id: string; name: string };
type Planet = Destination & { event: string; description: string; category?: string };
type Props = { planet: Planet; active: boolean; count: number; destinations: Destination[]; onNavigate: (id: string) => void };

const themes: Record<string, [string, string, string, string]> = {
  mercury: ["TEAM", "COMPETITIONS", "TECH", "INNOVATION"],
  venus: ["TEAM", "PERFORMANCES", "ARTS", "CULTURE"],
  earth: ["TEAM", "INITIATIVES", "SOCIAL", "IMPACT"],
  mars: ["TEAM", "CHALLENGES", "SPORTS", "ENTERTAINMENT"],
  jupiter: ["RESEARCH", "STUDY", "SCIENCE", "LEARNING"],
  saturn: ["TEAM", "VENTURES", "BUSINESS", "INNOVATION"],
  uranus: ["HANDS-ON", "PRACTICE", "SKILLS", "TRAINING"],
  neptune: ["DEBATE", "DISCUSSION", "LEAD", "LEADERSHIP"]
};
export default function PlanetScene({ planet, active, count, destinations, onNavigate }: Props) {
  const stars = useRef<HTMLCanvasElement>(null);
  const globe = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const renderedSize = useRef("");
  useEffect(() => {
    if (!active) return;
    let timer: number | undefined;
    const render = () => {
      const w = window.innerWidth, h = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const sizeKey = [w, h, dpr, art.current?.clientWidth ?? 0].join(":");
      if (renderedSize.current === sizeKey) return;
      renderedSize.current = sizeKey;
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
      if (globe.current && art.current?.clientWidth) drawMercury(globe.current, art.current.clientWidth, dpr);
    };
    const resize = () => { window.clearTimeout(timer); timer = window.setTimeout(render, 150); };
    render(); window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); window.clearTimeout(timer); };
  }, [planet.id, active]);

  return <section className={"mercury-live planet-live planet-live-" + planet.id} aria-label={planet.name + " events"}>
    <header className="planet-phone-header">
      <button type="button" onClick={() => onNavigate("sun")}>TECHNOVATION</button>
      <span>{String(destinations.findIndex(d => d.id === planet.id) + 1).padStart(2, "0")} / {String(destinations.length).padStart(2, "0")}</span>
    </header>
    <canvas ref={stars} className="mercury-stars" aria-hidden="true" />
    <div ref={art} className="mercury-artwork" aria-hidden="true">
      <svg className="mercury-orbit" viewBox="0 0 300 300">
        <ellipse cx="150" cy="150" rx="130" ry="147" transform="rotate(-28 150 150)" fill="none" stroke="currentColor" strokeWidth=".65" opacity=".4" />
      </svg>
      {planet.id === "saturn" && <svg className="planet-ring-back" viewBox="0 0 300 300">
        {[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx="150" cy="150" rx={143 - i * 2} ry={42 - i * 2} transform="rotate(-24 150 150)" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={.4 + i * .06} />)}
      </svg>}
      {planet.id === "earth" ? <EarthGlobe /> : planet.id === "mercury" ? <canvas ref={globe} className="planet-globe" /> : <img className="planet-globe" src={"/planet-textures/" + planet.id + ".png"} alt="" width={1400} height={1400} draggable={false} />}
      {planet.id === "saturn" && <svg className="planet-ring-front" viewBox="0 0 300 300">
        {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={"M " + (150 - 143 + i * 2) + " 150 A " + (143 - i * 2) + " " + (42 - i * 2) + " 0 0 0 " + (150 + 143 - i * 2) + " 150"} transform="rotate(-24 150 150)" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={.4 + i * .06} />)}
      </svg>}
    </div>
    <div className="mercury-live-copy">
      <div className="mercury-live-eyebrow"><i /> {planet.event}</div>
      <h1>{planet.name}</h1>
      <p>{planet.description}</p>
      <Link href={"/events?category=" + encodeURIComponent(planet.category || "")} className="mercury-live-button">{(planet.category || "Events").toUpperCase()} <span aria-hidden="true">→</span></Link>
    </div>
    <div className="mercury-live-stats">
      <div><strong>{String(count).padStart(2, "0")}</strong><span>EVENTS</span></div>
      <div><strong>{themes[planet.id][0]}</strong><span>{themes[planet.id][1]}</span></div>
      <div><strong>{themes[planet.id][2]}</strong><span>{themes[planet.id][3]}</span></div>
    </div>
    <nav className="mercury-live-dots" aria-label="Planet navigation">
      {destinations.map(d => <button key={d.id} type="button" aria-label={"Go to " + d.name}
        aria-current={d.id === planet.id ? "step" : undefined} onClick={() => onNavigate(d.id)} />)}
    </nav>
  </section>;
}