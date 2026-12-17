# TECHNOVATION — Codex Handoff

## Goal
Continue building TECHNOVATION as a premium, cinematic, interactive 3D solar-system website.

## Product concept
- Open on Earth and introduce the main event, TECHNOVATION.
- Scrolling should drive a cinematic journey through space: accelerate into a light-speed / hyperspace transition, travel to the next planet, then arrive at that planet.
- Each planet represents a TECHNOVATION event. Selecting a planet opens an immersive animated planetary landscape with event information and a participation CTA.
- The experience should feel premium, futuristic, cinematic, polished, and responsive—not like a generic dashboard.

## Existing implementation
- Next.js 14, React 18, TypeScript; Three.js, React Three Fiber, Drei, GSAP and Lenis dependencies.
- `app/page.tsx` contains the current solar-system and event content.
- `app/globals.css` contains visual styling; `app/layout.tsx` contains the root layout.
- Planet/event mapping is demo content. Procedural spheres and terrain are starter visuals, not final-quality assets.
- The current warp effect is triggered by planet selection; it is not yet a true scroll-progress-driven camera journey.
- Registration CTA is a placeholder. Do not invent real event dates, venues, fees or registration URLs.

## Demo planet mapping
- Earth — TECHNOVATION main event
- Mercury — Hackathon
- Venus — Technical Arena
- Mars — Gaming Frontier
- Jupiter — Robotics & Innovation
- Saturn — Creative Cosmos
- Uranus — Cultural Orbit
- Neptune — Grand Finale

## Priority tasks
1. Inspect the codebase and run it locally. Fix install, TypeScript, runtime and build errors first.
2. Implement scroll-progress-driven camera travel between planets, with smooth camera easing and cinematic hyperspace transitions.
3. Keep scroll navigation and clickable planet navigation synchronized.
4. Improve planets and destination scenes with high-quality materials, lighting, atmosphere, stars, post-processing and detailed terrain. Use optimized GLB/GLTF assets where suitable and properly licensed.
5. Give each planet a distinct arrival scene with event title, description, format/date/status and participation CTA.
6. Make the UI accessible and responsive, including keyboard navigation, reduced-motion support and mobile performance fallbacks.
7. Keep event data in a clean, easy-to-edit structure and clearly mark demo values.
8. Run type checks and `npm run build`; report what works and what remains incomplete.

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in a browser.

Make changes directly in this project. After changes, summarize files changed, tests run, and any real event details/assets needed from the owner.
