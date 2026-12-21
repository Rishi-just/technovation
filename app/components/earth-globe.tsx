"use client";

import { useEffect, useState, useRef } from "react";

// Orthographic 2D projection of the NASA Blue Marble base map.
export default function EarthGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const map = new Image();
    map.onload = () => {
      if (cancelled || !canvas.current) return;
      const texture = document.createElement("canvas");
      texture.width = map.width; texture.height = map.height;
      const mapContext = texture.getContext("2d", { willReadFrequently: true });
      const target = canvas.current.getContext("2d");
      if (!mapContext || !target) { setFailed(true); return; }
      mapContext.drawImage(map, 0, 0);
      const sw = texture.width, sh = texture.height;
      const src = mapContext.getImageData(0, 0, sw, sh).data;
      const size = 1600, radius = size / 2.6, center = size / 2;
      canvas.current.width = canvas.current.height = size;
      const image = target.createImageData(size, size), dst = image.data;
      const tilt = 18 * Math.PI / 180, lon = 65 * Math.PI / 180;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      for (let py = Math.floor(center - radius); py <= center + radius; py++) {
        for (let px = Math.floor(center - radius); px <= center + radius; px++) {
          const x = (px - center) / radius, y = (center - py) / radius;
          const rr = x * x + y * y;
          if (rr >= 1) continue;
          const z = Math.sqrt(1 - rr);
          const lat = Math.asin(Math.max(-1, Math.min(1, y * ct + z * st)));
          const longitude = Math.atan2(x, z * ct - y * st) + lon;
          const sx = ((longitude / (2 * Math.PI) + .5) * sw % sw + sw) % sw;
          const sy = Math.max(0, Math.min(sh - 1.001, (.5 - lat / Math.PI) * sh));
          const x0 = Math.floor(sx), x1 = (x0 + 1) % sw, y0 = Math.floor(sy);
          const fx = sx - x0, fy = sy - y0;
          const light = .13 + .99 * Math.max(0, -.53 * x + .40 * y + .74 * z);
          const atmosphere = Math.pow(1 - z, 5) * Math.max(0, -.45 * x + .35 * y + .45 * z) * .65;
          const i = (py * size + px) * 4;
          for (let c = 0; c < 3; c++) {
            const top = src[(y0 * sw + x0) * 4 + c] * (1 - fx) + src[(y0 * sw + x1) * 4 + c] * fx;
            const bottom = src[((y0 + 1) * sw + x0) * 4 + c] * (1 - fx) + src[((y0 + 1) * sw + x1) * 4 + c] * fx;
            const color = top * (1 - fy) + bottom * fy;
            dst[i + c] = Math.min(255, color * light + atmosphere * [65, 135, 255][c]);
          }
          dst[i + 3] = Math.min(255, (1 - rr) * radius * 255);
        }
      }
      target.putImageData(image, 0, 0);
    };
    map.onerror = () => { if (!cancelled) setFailed(true); };
    map.src = "/planet-textures/earth-map.jpg";
    return () => { cancelled = true; };
  }, []);
  return failed
    ? <img className="planet-globe" src="/planet-textures/earth.png" alt="" width={1400} height={1400} />
    : <canvas ref={canvas} className="planet-globe" aria-hidden="true" />;
}