# Parth Sarthi — CUBIQ Portfolio

An interactive React + Vite + React Three Fiber portfolio where a single procedural 3D cube reconfigures into each section and project.

Live site: [https://www.parthsarthi.tech](https://www.parthsarthi.tech)

## Run locally

Use Node.js 22.12+ or Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

```sh
npm run build
npm run preview
npm run lint
```

Production build output goes to `dist/`.

## Active architecture

`src/main.jsx` renders `src/cubiq/Cubiq.jsx` and loads `src/cubiq/cubiq.css`.

- `src/cubiq/Cubiq.jsx`: Hash-routed shell (`Home`, `Projects`, `Skills`, `Journey`, `About`, `Resume`, `Contact`), section copy, project case studies, skill filters, and timeline.
- `src/cubiq/Scene.jsx`: Lazy-loaded React Three Fiber `<Canvas>` with demand-mode rendering, instanced meshes, dynamic text labels, contact shadows, orbit controls, and adaptive quality.
- `src/cubiq/architecture.js`: Procedural 3D architectural kit generating instanced parts and labels for each section and project (`Volt Billing`, `GigMatch`, `Designs Law RAG`, `VIGIL`).
- `src/cubiq/mechanics.js`: Re-entrant pose interpolation engine (`unlock → travel → settle`).
- `src/cubiq/content.js`: CUBIQ sections, 3D form titles, project details, and timeline milestones (imports `profile` from `src/portfolio/content.js`).

## Content and assets

- Update project text and milestones in `src/cubiq/content.js`.
- Update contact links (`email`, `github`, `linkedin`, `resume`) in `src/portfolio/content.js`.
- Replace `public/Parth-Sarthi-Resume.pdf` to update the downloadable resume.
- `DM Sans` is served locally from `public/fonts/dm-sans-latin.woff2`.
- SEO metadata, canonical URL, Open Graph tags, `robots.txt`, `sitemap.xml`, and `404.html` live in `index.html` and `public/`.

## Browser verification

`scripts/test-cubiq.mjs` runs Playwright + axe-core checks against a running dev/preview server:

```sh
npm run dev
node scripts/test-cubiq.mjs
```

Set `TEST_URL` to override the target URL and `CHROME_PATH` to point to a custom Chrome/Chromium executable if needed.

## Vercel deployment

| Setting               | Value           |
| --------------------- | --------------- |
| Framework preset      | Vite            |
| Root directory        | Repository root |
| Install command       | `npm ci`        |
| Build command         | `npm run build` |
| Output directory      | `dist`          |
| Node.js version       | 24.x            |
| Environment variables | None required   |
