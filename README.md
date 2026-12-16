# TECHNOVATION — 3D Solar System Website

A Next.js + React Three Fiber starter for an immersive interplanetary event experience.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's included

- Cinematic TECHNOVATION landing page with Earth-inspired hero visual.
- Interactive Three.js solar-system scene.
- Clickable planet destinations and planet selector.
- Hyperspace transition overlay when switching destinations.
- Full-screen planet detail experience with procedural 3D terrain.
- Event detail panels, format/date/status fields and participation CTA.
- Responsive layouts for desktop and mobile.

## Important: replace demo content

Open `app/page.tsx` and edit the `planets` array near the top. The current event-to-planet mapping is placeholder content. Replace:
- `event`, `eyebrow`, `description`
- `date`, `format`
- `terrain`, `color`, `accent`

The registration button currently displays a placeholder alert. In the modal, replace the `alert(...)` action on the `I WANT TO PARTICIPATE` button with your real registration URL or route.

## Notes for Codex

1. Start by running `npm install` and `npm run dev`.
2. Keep the persistent solar-system scene and camera/planet navigation model.
3. Replace procedural sphere materials and terrain with approved Blender GLB/GLTF assets when available.
4. Implement scroll-progress-driven camera travel and a true velocity-based hyperspace sequence; the current build includes an interactive warp transition when a destination is selected.
5. Connect real event data, registration forms, analytics and accessibility refinements.
6. Test performance on mid-range mobile devices. Consider compressed GLB assets, texture atlases, lazy loading and reduced-motion support.

## Project structure

```text
technovation-3d/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── next.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```
