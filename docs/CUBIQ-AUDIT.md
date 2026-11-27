# CUBIQ source audit — 27 November 2026

Base portfolio commit: bd9059f. Work isolated on redesign/cubiq. Existing main and production domains must remain unchanged until preview approval.

## Sources and editorial choices

- Existing entry point is src/main.jsx → src/portfolio/Portfolio.jsx, not src/App.jsx. Retain Vite/React/R3F rather than migrate frameworks. Legacy implementation remains in source.
- public/Parth-Sarthi-Resume.pdf is present and text-selectable. Resume is authoritative over older src/data/personal.js: email sarthiparth2006@gmail.com; Hi-Tech Institute; B.Tech 2025–2029; CGPA 7.14 after second semester. Older data contains generic institution and stale contact/profile values.
- Resume documents LifeLens finalist rank 43/424, VIGIL Round 2, community roles, and Praniti as a concept with an unfiled disclosure. These are resume-reported, not independently certified awards.
- staynest README, server/src/controllers/bookingController.js, package structure: MERN stay booking. Code confirms date pricing, capacity and own-listing checks. It explicitly lacks overlapping-booking and past-date checks. Do not imply production readiness.
- volt-billing README, services/billingService.js and role-specific routes/models: utility electricity/water billing, progressive tariffs, fixed fees and overdue surcharge. Represent it as a meter terminal, not retail POS.
- gigmatch README, controllers/workerController.js and routes/models: EJS, Express, MongoDB, JWT cookies; customer/worker/admin flows. Status/ownership hardening remains needed.
- genai-rag-python is empty in repository inventory. Feature midterm-rag-genai instead: README, ask.py, main.py, ingest.py. Chroma retrieval of top-four passages with metadata, Gemini generation, FastAPI. Grounding is prompted, not guaranteed. Requires credentials and indexing.
- vigil-platform README, railmind/main.py, architecture/main.py and dashboard source: React/FastAPI, generated sensor data, anomaly processing, agent orchestration. Preserve prototype and team-work context. Do not present speculative infrastructure claims as measured results.

## Implementation

src/cubiq/content.js is the editorial source. layouts.js defines 27 persistent block identities for every form. Scene.jsx interpolates actual mesh transforms from their current positions, so interruptions do not jump to a previous layout. The Canvas remains mounted across navigation. On-demand rendering stops when transforms settle. No bloom, metallic materials, continuous auto-spin, or external font requests.

Hash navigation supports direct links, browser history and Escape from project details. Keyboard-accessible HTML project links duplicate 3D selection. Skills filter projects by their actual technology tags. Original resume is available as PDF and as a concise HTML summary.

Mobile (760px and under), reduced motion, manual static view and render failures use local SVG form studies. These preserve content and navigation without loading Three.js. SVG fallback is schematic; it does not reproduce mesh rotations.

## Verification

Run npm ci, npm run build, npm run lint. Legacy lint warnings are outside the new CUBIQ entry point.

Optional browser test tooling: npm install --prefix .tools/ui --no-package-lock playwright @axe-core/playwright

Run node scripts/test-cubiq.mjs against the local dev server, or set TEST_URL to a reachable deployment. The script checks section routing, persistent Canvas, project details/Escape, filtering, history, PDF bytes, accessibility, responsive widths and reduced motion. It writes screenshots and a JSON report under ignored test-results/.

No application backend, API secret, contact submission service or fabricated project demo is added. Contact uses mailto and clipboard. Existing canonical production metadata remains until approval.
