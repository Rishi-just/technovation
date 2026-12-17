 "use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { EventCategory } from "../lib/events";

type PlanetData = {
  id: string; name: string; event: string; eyebrow: string; description: string;
  color: string; size: number; orbit: number; date: string; format: string;
  terrain: string; accent: string; category?: EventCategory;
};

const planets: PlanetData[] = [
  { id:"mercury", name:"MERCURY", event:"TECHNICAL EVENTS", eyebrow:"01 / BUILD THE FUTURE", description:"Build, code, design and test ideas at the edge of technology.", color:"#b9a18a", size:.42, orbit:3.3, date:"7–9 JANUARY 2027", format:"TECHNICAL ARENA", terrain:"A cratered landscape of copper ridges, deep basins and a bright horizon.", accent:"#f4a261", category:"Technical Events" },
  { id:"venus", name:"VENUS", event:"CULTURAL EVENTS", eyebrow:"02 / MAKE YOURSELF HEARD", description:"Find the stage for performance, art and creative expression.", color:"#e6b76e", size:.64, orbit:4.5, date:"7–9 JANUARY 2027", format:"CULTURAL SHOWCASE", terrain:"Golden cloud seas, volcanic plateaus and a warm atmospheric glow.", accent:"#ffd166", category:"Cultural Events" },
  { id:"earth", name:"EARTH", event:"SOCIAL & AWARENESS", eyebrow:"03 / IDEAS THAT SHAPE US", description:"Explore the ideas and conversations shaping the world we share.", color:"#3d8ee8", size:.68, orbit:0, date:"TECHNOVATION 2027", format:"SOCIAL & AWARENESS", terrain:"Our home world: blue oceans, vivid continents and a living atmosphere.", accent:"#65d6ff", category:"Social & Awareness Events" },
  { id:"mars", name:"MARS", event:"SPORTS & ENTERTAINMENT", eyebrow:"04 / ENTER THE ARENA", description:"Enter the arena for fast play, friendly rivalry and shared thrills.", color:"#d86c4d", size:.52, orbit:5.7, date:"7–9 JANUARY 2027", format:"SPORTS & ENTERTAINMENT", terrain:"Rust-red dunes, monumental mesas and a distant electric storm.", accent:"#ff765e", category:"Sports & Entertainment Events" },
  { id:"jupiter", name:"JUPITER", event:"ACADEMIC EVENTS", eyebrow:"05 / STAY CURIOUS", description:"Push your curiosity further through research, science and problem-solving.", color:"#c99a73", size:1.02, orbit:7.1, date:"7–9 JANUARY 2027", format:"ACADEMIC CHALLENGES", terrain:"Vast swirling cloud formations, floating platforms and immense scale.", accent:"#e9b98e", category:"Academic Events" },
  { id:"saturn", name:"SATURN", event:"ENTREPRENEURSHIP & BUSINESS", eyebrow:"06 / TURN IDEAS INTO ACTION", description:"Turn sharp observations and bold ideas into ventures with purpose.", color:"#d8c08b", size:.82, orbit:8.7, date:"TECHNOVATION 2027", format:"ENTREPRENEURSHIP & BUSINESS", terrain:"Icy rings arch over a quiet world of crystalline mountains.", accent:"#f5d98f", category:"Entrepreneurship & Business Events" },
  { id:"uranus", name:"URANUS", event:"WORKSHOPS & TRAINING", eyebrow:"07 / LEARN BY DOING", description:"Get hands-on, practice new skills and learn by doing.", color:"#83d5d8", size:.72, orbit:10.1, date:"TECHNOVATION 2027", format:"WORKSHOPS & TRAINING", terrain:"A pale cyan world beneath luminous auroras and drifting ice.", accent:"#9df4ef", category:"Workshops & Training" },
  { id:"neptune", name:"NEPTUNE", event:"MANAGEMENT & LEADERSHIP", eyebrow:"08 / SHAPE WHAT COMES NEXT", description:"Debate, lead and shape the decisions that move communities forward.", color:"#4778df", size:.7, orbit:11.5, date:"7–8 JANUARY 2027", format:"MANAGEMENT & LEADERSHIP", terrain:"Deep-blue cliffs, ocean mist and brilliant atmospheric light.", accent:"#76a9ff", category:"Management & Leadership Events" }
];
const sun: PlanetData = { id:"sun", name:"SUN", event:"THE SOLAR SYSTEM", eyebrow:"OUR JOURNEY BEGINS AT THE STAR", description:"At the center of our planetary journey, a star brings every world into one system. Scroll onward to travel outward through the TECHNOVATION universe.", color:"#ffb33b", size:2.15, orbit:0, date:"THE BEGINNING", format:"SOLAR SYSTEM", terrain:"A blazing star wrapped in radiant layers of gold and amber.", accent:"#ffe6a3" };
const journeyPlanets = [sun, ...planets];
const planetPosition = (data: PlanetData): [number, number, number] => data.id === "sun" ? [0, 0, 0] : [(planets.indexOf(data) + 1) * 8, 0, 0];

function Planet({ data, selected, onSelect }: { data: PlanetData; selected: boolean; onSelect: () => void }) {
  const mesh = useRef<THREE.Mesh>(null);
  const targetScale = useMemo(() => new THREE.Vector3(), []);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas"); canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = data.color; ctx.fillRect(0, 0, 1024, 512);
    const seed = data.id.split("").reduce((n, c) => n + c.charCodeAt(0), 0);
    let state = seed; const random = () => { state = (state * 1664525 + 1013904223) % 4294967296; return state / 4294967296; };
    if (["earth", "venus", "mars", "mercury", "uranus", "neptune"].includes(data.id)) {
      ctx.fillStyle = data.id === "earth" ? "#67865c" : data.id === "mars" ? "#914d39" : data.id === "mercury" ? "#806e61" : data.id === "venus" ? "#f2d093" : "#b1d0d1";
      for (let i = 0; i < 22; i++) {
        const x = random() * 1024, y = random() * 512, rx = 20 + random() * 100, ry = 12 + random() * 55;
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += .18) { const wobble = .72 + random() * .48; const px = x + Math.cos(a) * rx * wobble, py = y + Math.sin(a) * ry * wobble; a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
        ctx.closePath(); ctx.fill();
      }
    } else {
      for (let y = 0; y < 512; y += 13 + random() * 20) { ctx.fillStyle = random() > .5 ? "rgba(255,225,178,.2)" : "rgba(29,36,54,.18)"; ctx.fillRect(0, y, 1024, 7 + random() * 20); }
    }
    const craterCount = data.id === "mercury" || data.id === "mars" ? 110 : 26;
    for (let i = 0; i < craterCount; i++) { const x = random() * 1024, y = random() * 512, r = 2 + random() * (data.id === "mercury" ? 17 : 8); ctx.fillStyle = "rgba(20,24,34,.16)"; ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r, random(), 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.13)"; ctx.lineWidth = 2; ctx.stroke(); }
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; return map;
  }, [data]);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * (selected ? .34 : .12);
      const target = selected ? 1.12 : 1;
      mesh.current.scale.lerp(targetScale.setScalar(target), .08);
    }
  });
  return (
    <group position={planetPosition(data)}>
      <Float speed={selected ? 1.7 : 1} rotationIntensity={.12} floatIntensity={.18}>
        <mesh ref={mesh} onClick={onSelect}>
          <sphereGeometry args={[data.size * 1.35, 64, 64]} />
          <meshStandardMaterial map={texture} roughness={.78} metalness={.04} emissive={data.color} emissiveIntensity={selected ? .12 : .015} />
        </mesh>
        <mesh scale={1.08}><sphereGeometry args={[data.size * 1.35, 48, 48]} /><meshBasicMaterial color={data.accent} side={THREE.BackSide} transparent opacity={selected ? .18 : .09} /></mesh>
        {data.id === "saturn" && <group rotation={[Math.PI / 2.35, .18, .1]}><mesh><ringGeometry args={[data.size * 1.35, data.size * 2.05, 96]} /><meshStandardMaterial color="#d8c08b" side={THREE.DoubleSide} transparent opacity={.78} /></mesh><mesh><ringGeometry args={[data.size * 2.13, data.size * 2.3, 96]} /><meshStandardMaterial color="#ead9ad" side={THREE.DoubleSide} transparent opacity={.38} /></mesh></group>}
        {selected && <mesh><sphereGeometry args={[data.size * 1.23, 32, 32]} /><meshBasicMaterial color={data.accent} wireframe transparent opacity={.2} /></mesh>}
      </Float>
    </group>
  );
}

function Sun({ onSelect }: { onSelect: () => void }) {
  const core = useRef<THREE.Mesh>(null);
  const surface = useMemo(() => {
    const canvas = document.createElement("canvas"); canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    const glow = ctx.createLinearGradient(0, 0, 0, 512); glow.addColorStop(0, "#ffcc68"); glow.addColorStop(.48, "#ff972e"); glow.addColorStop(1, "#e94b16"); ctx.fillStyle = glow; ctx.fillRect(0, 0, 1024, 512);
    let seed = 17; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 160; i++) { const y = rand() * 512, x = rand() * 1024; ctx.strokeStyle = i % 3 ? "rgba(255,213,112,.16)" : "rgba(205,54,12,.16)"; ctx.lineWidth = 1 + rand() * 5; ctx.beginPath(); ctx.ellipse(x, y, 30 + rand() * 140, 2 + rand() * 18, rand() * .3, 0, Math.PI * 2); ctx.stroke(); }
    for (let i = 0; i < 1200; i++) { ctx.fillStyle = `rgba(255,${100 + Math.floor(rand() * 130)},80,${rand() * .28})`; ctx.fillRect(rand() * 1024, rand() * 512, 1 + rand() * 3, 1 + rand() * 3); }
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; return map;
  }, []);
  useFrame((state) => { if (core.current) core.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * .8) * .018); });
  return <group position={[0, 0, 0]} onClick={onSelect}>
    <mesh ref={core}><sphereGeometry args={[2.15, 96, 96]} /><meshStandardMaterial map={surface} emissiveMap={surface} emissive="#ff6b16" emissiveIntensity={.62} roughness={.8} /></mesh>
    <mesh scale={1.08}><sphereGeometry args={[2.15, 64, 64]} /><meshBasicMaterial color="#ff9a31" transparent opacity={.1} /></mesh>
    <mesh scale={1.2}><sphereGeometry args={[2.15, 48, 48]} /><meshBasicMaterial color="#ff6b24" transparent opacity={.045} /></mesh>
    <pointLight position={[0, 0, 1]} color="#ffbd59" intensity={180} distance={65} />
  </group>;
}

function WarpStreaks({ active }: { active: boolean }) {
  const streaks = useMemo(() => Array.from({ length: 90 }, (_, i) => {
    const angle = i * 2.399, radius = 3 + (i % 9) * 1.45;
    const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x * .12, y * .12, 7), new THREE.Vector3(x, y, -18)]);
    return <lineSegments key={i} geometry={geometry}><lineBasicMaterial color={i % 5 ? "#9dcaff" : "#fff0d4"} transparent opacity={active ? .62 : 0} /></lineSegments>;
  }), [active]);
  return <group visible={active}>{streaks}</group>;
}

function SolarScene({ selected, onSelect, warp }: { selected: string; onSelect: (id: string) => void; warp: boolean }) {
  const { camera } = useThree();
  const target = planetPosition(journeyPlanets.find(p => p.id === selected)!);
  const destination = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, delta) => {
    destination.set(target[0], target[1] + 1.1, target[2] + (selected === "sun" ? 8 : 5.5));
    camera.position.lerp(destination, 1 - Math.exp(-delta * 3.2));
    camera.lookAt(target[0], target[1], target[2]);
  });
  return (
    <>
      <ambientLight intensity={.65} />
      <pointLight position={[0, 2, 3]} intensity={70} color="#b9d9ff" distance={35} />
      <pointLight position={[-7, -4, -8]} intensity={30} color="#6042ff" distance={30} />
      <Stars radius={100} depth={55} count={1600} factor={3} saturation={.12} fade speed={.2} />
      <Sparkles count={24} scale={22} size={1.2} speed={.12} opacity={.4} color="#9fcaff" />
      <WarpStreaks active={warp} />
      <Sun onSelect={() => onSelect("sun")} />
      {planets.map(p => <Planet key={p.id} data={p} selected={selected === p.id} onSelect={() => onSelect(p.id)} />)}
      <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
    </>
  );
}

function EarthOpening({ onSelect }: { onSelect: () => void }) {
  const earth = planets.find(p => p.id === "earth")!;
  return <><ambientLight intensity={.3} /><directionalLight position={[-4, 3, 5]} intensity={3.2} color="#c5e5ff" /><pointLight position={[3, -2, -3]} intensity={14} color="#287bff" distance={12} /><Stars radius={45} depth={25} count={1000} factor={3} fade speed={.18} /><Planet data={earth} selected={false} onSelect={onSelect} /></>;
}

function Landscape({ planet }: { planet: PlanetData }) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(70, 70, 100, 100);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const broad = Math.sin(x * .18) * .6 + Math.cos(y * .14) * .55 + Math.sin((x + y) * .09) * .8;
      const ridges = planet.id === "mars" || planet.id === "mercury" ? Math.abs(Math.sin(x * .24) * Math.cos(y * .18)) * 1.8 : 0;
      const ice = planet.id === "saturn" || planet.id === "uranus" ? Math.sin(x * .42) * Math.cos(y * .4) * .5 : 0;
      const h = broad + ridges + ice + Math.cos(x * .32 + y * .12) * .22;
      pos.setZ(i, h);
    }
    geo.computeVertexNormals();
    return geo;
  }, [planet.id]);
  return (
    <>
      <color attach="background" args={["#080b14"]} />
      <fog attach="fog" args={["#080b14", 13, 45]} />
      <ambientLight intensity={.75} />
      <directionalLight position={[-5, 9, 4]} intensity={2.1} color={planet.accent} />
      <pointLight position={[4, 3, -5]} intensity={35} color={planet.color} distance={30} />
      <Stars radius={80} depth={35} count={1800} factor={3} fade speed={.2} />
      <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, -10]}>
        <meshStandardMaterial color={planet.color} roughness={1} metalness={.05} />
      </mesh>
      <mesh position={[0, 3.5, -19]}>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial color={planet.accent} transparent opacity={.12} />
      </mesh>
      <Sparkles count={80} scale={[30, 12, 30]} size={2} speed={.22} color={planet.accent} opacity={.55} />
    </>
  );
}

export default function Home() {
  const [selected, setSelected] = useState("sun");
  const [detail, setDetail] = useState<PlanetData | null>(null);
  const [transition, setTransition] = useState<{ destination: string; id: number } | null>(null);
  const activeStop = useRef(0);
  const programmaticTarget = useRef<number | null>(null);
  const travelLocked = useRef(false);
  const homeFrame = useRef<HTMLIFrameElement>(null);
  const neptuneFrame = useRef<HTMLIFrameElement>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const transitionTimer = useRef<number | undefined>(undefined);
  const scrollSettleTimer = useRef<number | undefined>(undefined);
  const unlockTimer = useRef<number | undefined>(undefined);
  const transitionId = useRef(0);
  const progressBar = useRef<HTMLSpanElement>(null);
  const beginTravel = (id: string) => {
    if (selectedRef.current === id) return;
    selectedRef.current = id;
    setSelected(id);
    setTransition({ destination: id, id: ++transitionId.current });
    window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setTransition(null), 1000);
  };
  const advanceOneStop = (delta: number) => {
    if (Math.abs(delta) < 8 || travelLocked.current) return;
    const direction = delta > 0 ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(journeyPlanets.length - 1, activeStop.current + direction));
    if (nextIndex === activeStop.current) return;

    travelLocked.current = true;
    activeStop.current = nextIndex;
    programmaticTarget.current = nextIndex;
    beginTravel(journeyPlanets[nextIndex].id);
    window.scrollTo({ top: nextIndex * window.innerHeight, behavior: "smooth" });
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => { travelLocked.current = false; }, 1050);
  };
  const goToPlanet = (id: string, scroll = true) => {
    setDetail(null);
    beginTravel(id);
    if (scroll) {
      const index = journeyPlanets.findIndex(p => p.id === id);
      activeStop.current = index;
      programmaticTarget.current = index;
      window.scrollTo({ top: index * window.innerHeight, behavior: "smooth" });
    }
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    const onHomeMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const fromHome = event.source === homeFrame.current?.contentWindow;
      const fromNeptune = event.source === neptuneFrame.current?.contentWindow;
      if (!fromHome && !fromNeptune) return;
      if (event.data?.type === "technovation-scroll" && ((fromHome && selectedRef.current === "sun") || (fromNeptune && selectedRef.current === "neptune"))) {
        advanceOneStop(Number(event.data.deltaY) || 0);
      }
      if (fromHome && event.data?.type === "technovation-begin") goToPlanet("mercury");
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8) return;
      event.preventDefault();
      advanceOneStop(event.deltaY);
    };
    let touchStartY = 0;
    const onTouchStart = (event: TouchEvent) => { touchStartY = event.touches[0]?.clientY ?? 0; };
    const onTouchMove = (event: TouchEvent) => {
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      if (Math.abs(touchStartY - currentY) > 12) event.preventDefault();
    };
    const onTouchEnd = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY ?? touchStartY;
      const delta = touchStartY - endY;
      if (Math.abs(delta) > 45) advanceOneStop(delta);
    };
    const onScroll = () => {
      const progressValue = Math.max(0, Math.min(100, (window.scrollY / (window.innerHeight * (journeyPlanets.length - 1))) * 100));
      if (progressBar.current) progressBar.current.style.width = `${progressValue}%`;
      window.clearTimeout(scrollSettleTimer.current);
      scrollSettleTimer.current = window.setTimeout(() => {
        const settledIndex = Math.max(0, Math.min(journeyPlanets.length - 1, Math.round(window.scrollY / window.innerHeight)));
        const target = programmaticTarget.current;
        if (target !== null && Math.abs(window.scrollY - target * window.innerHeight) < window.innerHeight * .6) {
          activeStop.current = target;
          programmaticTarget.current = null;
          return;
        }
        programmaticTarget.current = null;
        if (settledIndex === activeStop.current) return;
        activeStop.current = settledIndex;
        beginTravel(journeyPlanets[settledIndex].id);
      }, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("message", onHomeMessage);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("message", onHomeMessage);
      window.clearTimeout(scrollSettleTimer.current);
      window.clearTimeout(transitionTimer.current);
      window.clearTimeout(unlockTimer.current);
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDetail(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <main className={`site-shell ${selected === "sun" ? "sun-active" : ""}`}>
      <div className="grain" />
      <div className="journey-progress"><span ref={progressBar} /></div>
      <div className="journey-brand" onClick={() => goToPlanet("earth")}>T<span>·</span> TECHNOVATION</div>
      <div className="journey-counter">{String(journeyPlanets.findIndex(p => p.id === selected) + 1).padStart(2, "0")} <i>/</i> 09</div>
      <div className="journey-canvas">{selected === "neptune" ? <iframe ref={neptuneFrame} className="neptune-frame" title="Animated 3D Neptune" src="/neptune-experience.html" /> : <Canvas camera={{ position: [0, 2, 16], fov: 48 }} dpr={[.65, 1]}><SolarScene selected={selected} warp={Boolean(transition)} onSelect={id => goToPlanet(id)} /></Canvas>}</div>
      <div className={`journey-vignette ${selected === "neptune" ? "neptune-active" : ""}`} />
      <div className="journey-scenes">
        <section className="planet-chapter homepage-chapter" aria-label="TECHNOVATION home">
          {selected === "sun" && <iframe ref={homeFrame} title="TECHNOVATION solar system homepage" src="/technovation-background/index.html" />}
        </section>
        {planets.map((planet, planetIndex) => {
          const index = planetIndex + 1;
          return <section className="planet-chapter" key={planet.id} aria-label={`${planet.name}: ${planet.event}`}>
          <div className="chapter-copy"><span className="chapter-index">{String(index + 1).padStart(2, "0")} / 09 · {planet.eyebrow}</span><h1>{planet.event}</h1><p>{planet.description}</p>{planet.category && <Link className="chapter-enter" href={`/planets/${planet.id}`}>BATTLE HERE <span>↗</span></Link>}</div>
          <div className="chapter-scroll">SCROLL TO TRAVEL <span>↓</span></div>
        </section>;
        })}
      </div>

      {transition && <div className="warp-overlay" key={transition.id} aria-hidden="true"><video className="warp-video" src="/planet-travel.mp4" autoPlay muted playsInline preload="auto" /><div className="warp-caption">ENTERING {journeyPlanets.find(planet => planet.id === transition.destination)?.name}</div></div>}
      {detail && <div className="planet-modal" role="dialog" aria-modal="true">
        <div className="modal-scene"><Canvas camera={{position:[0, 4, 13], fov:52}}><Landscape planet={detail} /></Canvas><div className="scene-vignette" /><div className="scene-coordinate">PLANETARY SURFACE / {detail.name}</div><button className="close-modal" onClick={()=>setDetail(null)}>✕ <span>BACK TO ORBIT</span></button><div className="scene-title"><span>{detail.eyebrow}</span><h2>{detail.event}</h2><p>{detail.terrain}</p></div></div>
        <div className="modal-content"><div className="modal-number">DESTINATION {String(planets.findIndex(p=>p.id===detail.id)+1).padStart(2,"0")} <span> / TECHNOVATION</span></div><h3>{detail.name}<br/><em>{detail.event}</em></h3><p className="modal-description">{detail.description}</p><div className="event-facts"><div><span>FORMAT</span><b>{detail.format}</b></div><div><span>DATE</span><b>{detail.date}</b></div><div><span>STATUS</span><b className="status-upcoming">● DETAILS SOON</b></div></div><Link className="primary-button register-button" href={detail.id === "mercury" ? "/register?event=grand-hackathon-24-hr" : "/register"}>I WANT TO PARTICIPATE <span>↗</span></Link><button className="back-link" onClick={()=>setDetail(null)}>← RETURN TO SOLAR SYSTEM</button></div>
      </div>}
    </main>
  );
}
