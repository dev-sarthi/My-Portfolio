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

## Architectural rebuild — 28 November 2026

The approved image is an art-direction reference only. It is not shipped, sampled into textures, used as a background, or rendered in the portfolio. All twelve environments are real procedural Three.js geometry. No cube pictures, image sequences, or video substitutions are used on any viewport.

### Asset pipeline

- `architecture.js`: reusable architectural kit and twelve model recipes. Instanced bevelled stone, glass, light channels, foliage, rods, and custom extruded arch profiles. Windows have frames, interior tables, seating, floors and roof terraces. Arches have real openings.
- `mechanics.js`: persistent mesh-slot transforms, unlock offsets, raised travel paths, quaternion rotation, delayed emergence, and final assembly. A new route snapshots the displayed transforms, so interruption never uses stale endpoints. The sequence takes approximately 2.35 seconds at normal rendering speed.
- `Scene.jsx`: shared geometry/material resources, procedural limestone bump texture, studio lights, soft contact shadows, live orbit/zoom and hit testing. Text labels and specification screens are generated text textures attached to real surfaces. They do not depict screenshots or live application data.
- `Cubiq.jsx` and `cubiq.css`: architectural index, editorial type, direct navigation, visible inspection actions, HTML project content and resume, skill connections, milestones, and contact actions.

### Environments and actions

Core: staggered facade panels, recessed seams, inset faces, brass skeleton, restrained amber joints; hover displaces a module and selection opens the inside.

District: five selectable glazed pavilions, roof terraces, connecting walkways, stairs and planted courts. Building selection reconstructs a project model.

System: central core, eight selectable labelled technology modules and highlighted connections; the same selection filters verified projects in HTML.

Ascent: three connected flights, extruded arched supports, elevated landings and planting. Milestones select the corresponding HTML timeline entry.

Blueprint: six specification panels rotate and unfold, with readable text on the surfaces. Selection exposes the HTML resume; the unchanged text-selectable PDF remains downloadable.

Inside: exploded facade layers reveal the structural skeleton, nested slabs and illuminated central core. Components select community/background themes.

Connection: nested architectural portals, entry steps and planting. Frame selection identifies the email, GitHub or LinkedIn destination; HTML links perform the navigation.

Project models: StayNest residence with a lifted roof; Volt utility terminal with an extending bill slip; GigMatch with a raising bridge; RAG knowledge library with a highlighted retrieval route; VIGIL console with pull-forward displays. These are physical metaphors, not extra functionality claimed for the applications.

### Accessibility and quality

Mobile retains real-time 3D. It uses fewer foliage instances, DPR 1 and lighter shadow settings. Desktop adapts downward after sustained slow frames. Reduced-motion preference removes assembly animation and idle movement while retaining orbit and selection. An explicit pause control stops idle movement. Rendering rests when settled outside the home idle state. WebGL failure is disclosed in text; the complete HTML content remains usable without a fake cube image.

### Verification

`npm run build` builds the actual Vercel artifact. `node node_modules/oxlint/bin/oxlint src/cubiq` checks the rebuilt source. `node scripts/test-cubiq.mjs` exercises geometry bounds, persistent Canvas, orbit, interrupted navigation, all environments, project inspections, skill filtering/history, milestone selection, clipboard, PDF bytes, 3D hit testing, automated accessibility, responsive layouts, mobile touch rotation and reduced motion. The suite uses local optional Playwright/axe tools under ignored `.tools/ui` and writes evidence to ignored `test-results/architecture`.

### Honest differences from the concept

The result is a procedural real-time interpretation, not an exact reproduction of the concept's offline lighting and sculpted meshes. Foliage is stylised low-poly geometry. Recess lighting uses emissive channels rather than full global illumination. Screen-space ambient occlusion is omitted from the final compatibility-oriented lighting path; the reference has softer, more nuanced occlusion. Object screens show labelled conceptual system diagrams, not invented application screenshots or live telemetry. Transitions use coordinated transform paths; there is no rigid-body collision simulation. Physical mobile hardware and every possible GPU are outside automated browser coverage. The existing production deployment is preserved until approval.

### Preview deployment guard

The current live deployment at audit time is dpl_87jgbH7BhKruHuE31QPrMpq1K8Fj (f988407). It was redeployed to production before this rebuild. Preserve it. vercel.json disables automatic deployments only for redesign/cubiq; this revision is deployed manually with target preview. This avoids relying on an unexposed production-branch setting. Main remains untouched.
