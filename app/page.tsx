 "use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { EventCategory, events, eventSlug } from "../lib/events";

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

const WHEEL_GESTURE_IDLE_MS = 200;
export default function Home() {
  const [selected, setSelected] = useState("sun");
  const activeStop = useRef(0);
  const homeFrame = useRef<HTMLIFrameElement>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const scrollSettleTimer = useRef<number | undefined>(undefined);
  const wheelGestureTimer = useRef<number | undefined>(undefined);
  const wheelGestureActive = useRef(false);
  const progressBar = useRef<HTMLSpanElement>(null);
  const planetVideoRef = useRef<HTMLVideoElement>(null);
  const getStopTop = (index: number) => {
    const chapter = document.querySelectorAll<HTMLElement>(".planet-chapter")[index];
    return chapter ? chapter.getBoundingClientRect().top + window.scrollY : index * window.innerHeight;
  };
  const advanceOneStop = (delta: number) => {
    if (Math.abs(delta) < 8) return;
    const direction = delta > 0 ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(journeyPlanets.length - 1, activeStop.current + direction));
    if (nextIndex === activeStop.current) return;

    activeStop.current = nextIndex;
    const id = journeyPlanets[nextIndex].id;
    selectedRef.current = id;
    setSelected(id);
    window.scrollTo(0, getStopTop(nextIndex));
  };
  const advanceFromWheelGesture = (delta: number) => {
    if (Math.abs(delta) < 8) return;
    if (!wheelGestureActive.current) {
      wheelGestureActive.current = true;
      advanceOneStop(delta);
    }
    window.clearTimeout(wheelGestureTimer.current);
    wheelGestureTimer.current = window.setTimeout(() => {
      wheelGestureActive.current = false;
    }, WHEEL_GESTURE_IDLE_MS);
  };
  const goToPlanet = (id: string, scroll = true) => {
    if (scroll) {
      const index = journeyPlanets.findIndex(p => p.id === id);
      activeStop.current = index;
    }
    selectedRef.current = id;
    setSelected(id);
    if (scroll) {
      window.scrollTo(0, getStopTop(journeyPlanets.findIndex(p => p.id === id)));
    }
  };
  useEffect(() => {
    document.documentElement.classList.add("planet-journey");
    window.scrollTo(0, 0);
    const onHomeMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const fromHome = event.source === homeFrame.current?.contentWindow;
      if (!fromHome) return;
      if (event.data?.type === "technovation-scroll" && selectedRef.current === "sun") {
        advanceFromWheelGesture(Number(event.data.deltaY) || 0);
      }
      if (fromHome && event.data?.type === "technovation-begin") goToPlanet("mercury");
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8) return;
      // The embedded Sun scene relays its own wheel gesture.
      if (homeFrame.current && event.composedPath().includes(homeFrame.current)) return;
      event.preventDefault();
      advanceFromWheelGesture(event.deltaY);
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
      const lastStopTop = getStopTop(journeyPlanets.length - 1);
      const progressValue = Math.max(0, Math.min(100, lastStopTop ? (window.scrollY / lastStopTop) * 100 : 0));
      if (progressBar.current) progressBar.current.style.width = progressValue + "%";
      window.clearTimeout(scrollSettleTimer.current);
      scrollSettleTimer.current = window.setTimeout(() => {
        const stopTops = journeyPlanets.map((_, index) => getStopTop(index));
        const settledIndex = stopTops.reduce((nearest, top, index) => Math.abs(top - window.scrollY) < Math.abs(stopTops[nearest] - window.scrollY) ? index : nearest, 0);
        if (settledIndex !== activeStop.current) {
          activeStop.current = settledIndex;
        }
        const settledTop = stopTops[settledIndex];
        if (Math.abs(window.scrollY - settledTop) > 4) {
          window.scrollTo({ top: settledTop, behavior: "smooth" });
        }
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
      document.documentElement.classList.remove("planet-journey");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("message", onHomeMessage);
      window.clearTimeout(scrollSettleTimer.current);
      window.clearTimeout(wheelGestureTimer.current);
    };
  }, []);

  useEffect(() => {
    if (planetVideoRef.current) {
      planetVideoRef.current.playbackRate = 0.4;
    }
  }, [selected]);

  return (
    <main className={`site-shell ${selected === "sun" ? "sun-active" : ""}`}>
      <div className="grain" />
      <div className="journey-progress"><span ref={progressBar} /></div>
      <div className="journey-brand" onClick={() => goToPlanet("earth")}>T<span>·</span> TECHNOVATION</div>
      <div className="journey-counter">{String(journeyPlanets.findIndex(p => p.id === selected) + 1).padStart(2, "0")} <i>/</i> 09</div>
      <div className={`journey-canvas planet-video-scene planet-video-${selected}`} aria-hidden="true">
        {selected === "mercury" && <div className="mercury-image-scene" />}
        {selected === "venus" && <div className="venus-image-scene" />}
        {selected === "earth" && <div className="earth-image-scene" />}
        {selected === "mars" && <div className="mars-image-scene" />}
        {selected === "jupiter" && <div className="jupiter-image-scene" />}
        {selected === "saturn" && <div className="saturn-image-scene" />}
        {selected === "uranus" && <div className="uranus-image-scene" />}
        {selected === "neptune" && <div className="neptune-image-scene" />}
        {selected !== "sun" && selected !== "mercury" && selected !== "venus" && selected !== "earth" && selected !== "mars" && selected !== "jupiter" && selected !== "saturn" && selected !== "uranus" && selected !== "neptune" && <video key={selected} ref={planetVideoRef} className="planet-scene-video" src={`/videos/planets/${selected}.mp4`} autoPlay muted loop playsInline preload="auto" onError={event => { event.currentTarget.style.display = "none"; }} />}
      </div>
      <div className="journey-vignette" />
      {selected !== "sun" && (() => {
        const planet = planets.find(p => p.id === selected);
        const event = events.find(e => e.category === planet?.category);
        return event ? <div className="planet-action-frame">
          <span className="planet-event-count" aria-label={` ${events.filter(item => item.category === planet?.category).length} events`}>{String(events.filter(item => item.category === planet?.category).length).padStart(2, "0")}</span>
          <Link className="planet-action-button" href={`/events/${eventSlug(event.title)}`}>EXPLORE EVENTS <span aria-hidden="true">→</span></Link>
        </div> : null;
      })()}
      <div className="journey-scenes">
        <section className="planet-chapter homepage-chapter" aria-label="TECHNOVATION home">
          {selected === "sun" && <iframe ref={homeFrame} title="TECHNOVATION solar system homepage" src="/technovation-background/index.html" />}
        </section>
        {planets.map((planet, planetIndex) => {
          const index = planetIndex + 1;
          return <section className="planet-chapter" key={planet.id} aria-label={`${planet.name}: ${planet.event}`}>
          <div className={`chapter-copy ${planet.id === "mercury" || planet.id === "venus" || planet.id === "earth" || planet.id === "mars" || planet.id === "jupiter" || planet.id === "saturn" || planet.id === "uranus" || planet.id === "neptune" ? "mercury-copy" : ""}`}><span className="chapter-index">{String(index + 1).padStart(2, "0")} / 09 · {planet.eyebrow}</span><h1>{planet.event}</h1><p>{planet.description}</p>{false && planet.category && <Link className="chapter-enter" href={`/events/${eventSlug((events.find(e => e.category === planet.category) ?? { title: '' }).title)}`}>{planet.id === "mercury" || planet.id === "venus" || planet.id === "earth" || planet.id === "mars" || planet.id === "jupiter" || planet.id === "saturn" || planet.id === "uranus" || planet.id === "neptune" ? "EXPLORE EVENTS" : "BATTLE HERE"} <span>↗</span></Link>}</div>
          <div className="chapter-scroll">SCROLL TO TRAVEL <span>↓</span></div>
        </section>;
        })}
      </div>
    </main>
  );
}
