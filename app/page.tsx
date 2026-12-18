 "use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { EventCategory } from "../lib/events";

type PlanetData = {
  id: string; name: string; event: string; eyebrow: string; description: string;
  category?: EventCategory;
};

const planets: PlanetData[] = [
  { id:"mercury", name:"MERCURY", event:"TECHNICAL EVENTS", eyebrow:"01 / BUILD THE FUTURE", description:"Build, code, design and test ideas at the edge of technology.", category:"Technical Events" },
  { id:"venus", name:"VENUS", event:"CULTURAL EVENTS", eyebrow:"02 / MAKE YOURSELF HEARD", description:"Find the stage for performance, art and creative expression.", category:"Cultural Events" },
  { id:"earth", name:"EARTH", event:"SOCIAL & AWARENESS", eyebrow:"03 / IDEAS THAT SHAPE US", description:"Explore the ideas and conversations shaping the world we share.", category:"Social & Awareness Events" },
  { id:"mars", name:"MARS", event:"SPORTS & ENTERTAINMENT", eyebrow:"04 / ENTER THE ARENA", description:"Enter the arena for fast play, friendly rivalry and shared thrills.", category:"Sports & Entertainment Events" },
  { id:"jupiter", name:"JUPITER", event:"ACADEMIC EVENTS", eyebrow:"05 / STAY CURIOUS", description:"Push your curiosity further through research, science and problem-solving.", category:"Academic Events" },
  { id:"saturn", name:"SATURN", event:"ENTREPRENEURSHIP & BUSINESS", eyebrow:"06 / TURN IDEAS INTO ACTION", description:"Turn sharp observations and bold ideas into ventures with purpose.", category:"Entrepreneurship & Business Events" },
  { id:"uranus", name:"URANUS", event:"WORKSHOPS & TRAINING", eyebrow:"07 / LEARN BY DOING", description:"Get hands-on, practice new skills and learn by doing.", category:"Workshops & Training" },
  { id:"neptune", name:"NEPTUNE", event:"MANAGEMENT & LEADERSHIP", eyebrow:"08 / SHAPE WHAT COMES NEXT", description:"Debate, lead and shape the decisions that move communities forward.", category:"Management & Leadership Events" }
];
const sun: PlanetData = { id:"sun", name:"SUN", event:"THE SOLAR SYSTEM", eyebrow:"OUR JOURNEY BEGINS AT THE STAR", description:"At the center of our planetary journey, a star brings every world into one system. Scroll onward to travel outward through the TECHNOVATION universe." };
const journeyPlanets = [sun, ...planets];
export default function Home() {
  const [selected, setSelected] = useState("sun");
  const [transition, setTransition] = useState<{ destination: string; id: number } | null>(null);
  const activeStop = useRef(0);
  const programmaticTarget = useRef<number | null>(null);
  const travelLocked = useRef(false);
  const homeFrame = useRef<HTMLIFrameElement>(null);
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
    travelLocked.current = true;
    window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setTransition(null), 1000);
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => { travelLocked.current = false; }, 1050);
  };
  const advanceOneStop = (delta: number) => {
    if (Math.abs(delta) < 8 || travelLocked.current) return;
    const direction = delta > 0 ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(journeyPlanets.length - 1, activeStop.current + direction));
    if (nextIndex === activeStop.current) return;

    activeStop.current = nextIndex;
    programmaticTarget.current = nextIndex;
    beginTravel(journeyPlanets[nextIndex].id);
    window.scrollTo({ top: nextIndex * window.innerHeight, behavior: "smooth" });
  };
  const goToPlanet = (id: string, scroll = true) => {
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
      if (!fromHome) return;
      if (event.data?.type === "technovation-scroll" && selectedRef.current === "sun") {
        advanceOneStop(Number(event.data.deltaY) || 0);
      }
      if (fromHome && event.data?.type === "technovation-begin") goToPlanet("mercury");
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8) return;
      // The embedded Sun scene relays its own wheel gesture. Don't process a
      // chained copy of that same gesture in the parent document as well.
      if (homeFrame.current && event.composedPath().includes(homeFrame.current)) return;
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
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) homeFrame.current?.contentWindow?.postMessage({ type: "technovation-sync-size" }, window.location.origin);
    };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("message", onHomeMessage);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("message", onHomeMessage);
      window.clearTimeout(scrollSettleTimer.current);
      window.clearTimeout(transitionTimer.current);
      window.clearTimeout(unlockTimer.current);
    };
  }, []);
  return (
    <main className={`site-shell ${selected === "sun" ? "sun-active" : ""}`}>
      <div className="grain" />
      <div className="journey-progress"><span ref={progressBar} /></div>
      <div className="journey-brand" onClick={() => goToPlanet("earth")}>T<span>·</span> TECHNOVATION</div>
      <div className="journey-counter">{String(journeyPlanets.findIndex(p => p.id === selected) + 1).padStart(2, "0")} <i>/</i> 09</div>
      <div className={`journey-canvas planet-video-scene planet-video-${selected}`} aria-hidden="true">
        {selected !== "sun" && <video key={selected} className="planet-scene-video" src={`/videos/planets/${selected}.mp4`} autoPlay muted loop playsInline preload="none" onError={event => { event.currentTarget.style.display = "none"; }} />}
      </div>
      <div className="journey-vignette" />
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
    </main>
  );
}
