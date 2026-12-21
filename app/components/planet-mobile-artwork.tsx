"use client";

import { useEffect, useRef, useState } from "react";
import { drawMercury } from "./mercury-scene";
import EarthGlobe from "./earth-globe";

export default function PlanetMobileArtwork({ id }: { id: string }) {
  const [mobile, setMobile] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 820px)");
    const sync = () => setMobile(media.matches);
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (mobile && id === "mercury" && canvas.current) drawMercury(canvas.current, 640, 1);
  }, [mobile, id]);
  if (!mobile) return null;
  return <div className="planet-mobile-art" aria-hidden="true">
    <span className="planet-mobile-orbit" />
    {id === "earth" ? <EarthGlobe /> : id === "mercury"
      ? <canvas ref={canvas} className="planet-globe" />
      : <img className="planet-globe" src={"/planet-textures/" + id + ".png"} alt="" width={1400} height={1400} />}
    {id === "saturn" && <svg viewBox="0 0 300 300" className="planet-mobile-rings">
      {[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx="150" cy="150" rx={143-i*2} ry={42-i*2} transform="rotate(-24 150 150)" fill="none" stroke="currentColor" strokeWidth="1.5" />)}
    </svg>}
  </div>;
}