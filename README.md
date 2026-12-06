# UNDERCITY

### The City Beneath the City.

An immersive, frontend-only web experience that visualizes the invisible infrastructure operating beneath a modern city: water, power, transport, digital networks, waste and the ground itself.

It is built as an interactive digital museum rather than a dashboard. Visitors peel back the surface of a city, trace how systems connect, and simulate what happens when one of them fails.

> All data in this project is **illustrative demo data**. It is not live or real infrastructure information, and the failure simulation is educational, not a prediction.

---

## Features

- **Cinematic hero** with an engraved city cross-section and a topographic contour background
- **Loading screen** with an animated underground-layer symbol
- **The Invisible World**, an editorial introduction section
- **Six Hidden Systems**, an asymmetric grid of Water, Power, Mobility, Connectivity, Waste and Climate, each with unique artwork and hover effects
- **Interactive City Atlas**, the centrepiece:
  - Layer selector with multi-system visibility
  - SVG underground cross-section with hover labels and clickable nodes
  - Live-updating system details panel
  - **Peel Back the City** slider (Surface, Subsurface, Networks, Deep Infrastructure)
  - Toolbar: 2D/3D view, Surface/Underground, depth control, reset, fullscreen
- **Everything Is Connected**, an interactive dependency map between systems
- **Failure Simulation** with 5 scenarios and cascading impact visualization
- **A Day Under Your Feet**, a 24-hour timeline with a day-to-night transition
- **Cross-Section Archive**, four editorial panels with expanded views
- **Closing section** and a minimal footer

---

## Tech Stack

| Area | Tools |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion, GSAP |
| Graphics | Inline SVG |
| Icons | Lucide React |
| Fonts | Instrument Serif (display), DM Sans (interface) |

No backend, database or authentication. Everything runs in the browser.

---

## Getting Started

**Requirements:** Node.js 18 or higher

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/undercity.git
cd undercity

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Other commands

```bash
npm run build   # type-check and create a production build in /dist
npm run preview   # preview the production build locally
```

---

## Project Structure

```text
undercity/
├── SPEC.md                  # Full design and development specification
├── CLAUDE.md                # Project rules for AI-assisted development
├── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroIllustration.tsx
│   │   ├── IntroSection.tsx
│   │   ├── SystemsGrid.tsx
│   │   ├── SystemCard.tsx
│   │   ├── CityAtlas.tsx
│   │   ├── CityCrossSection.tsx
│   │   ├── LayerSelector.tsx
│   │   ├── SystemDetails.tsx
│   │   ├── AtlasToolbar.tsx
│   │   ├── PeelSlider.tsx
│   │   ├── ConnectionMap.tsx
│   │   ├── FailureSimulation.tsx
│   │   ├── CityTimeline.tsx
│   │   ├── Archive.tsx
│   │   ├── ClosingSection.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── systems.ts       # System info and atlas content
│   │   ├── network.ts       # Dependency map data
│   │   └── scenarios.ts     # Failure simulation scenarios
│   ├── hooks/
│   │   └── useScrollProgress.ts
│   ├── styles/
│   │   └── globals.css      # CSS variables, fonts, base styles
│   ├── App.tsx
│   └── main.tsx
└── tailwind.config.js
```

Sample data lives in `src/data/`, never inside components.

---

## Design System

**Typography**

- Display: Instrument Serif, for headlines, with italics for emphasis
- Interface: DM Sans, for navigation, labels, body text and controls

**Colour palette**

| Colour | Hex | Usage |
|---|---|---|
| Warm ivory | `#F1EDE2` | Main background |
| Electric blue | `#174BFF` | Primary highlights |
| Deep cobalt | `#1035B9` | Maps and illustrations |
| Almost black | `#08090C` | Dark sections |
| Paper white | `#FAF8F1` | Text on dark |
| Muted grey | `#85847F` | Secondary text |
| Water blue | `#35A9FF` | Water network |
| Signal orange | `#F07838` | Electricity and warnings |
| Earth brown | `#80634C` | Geological layers |
| Waste green | `#789B70` | Waste systems |

The core identity is ivory, black and electric blue. System colours appear only when representing their own network.

---

## Page Flow

1. Hero: *The city you see. The city you don't.*
2. The Invisible World
3. Six Hidden Systems
4. Interactive City Atlas (Peel Back the City)
5. Everything Is Connected
6. One Failure, A Thousand Consequences
7. A Day Under Your Feet
8. The Cross-Section Archive
9. Closing: *You walk above it. It works beneath you.*
10. Footer

---

## Development Roadmap

- [x] Phase 1: Visual foundation (setup, navbar, loader, hero)
- [x] Phase 2: Editorial experience (intro, systems grid, connections, archive, closing, footer)
- [x] Phase 3: Interactive experience (atlas, peel slider, toolbar, failure simulation, timeline)
- [ ] Phase 4: Polish (scroll animations, mobile responsiveness, full interaction audit, performance)
- [ ] Deployment (Vercel)

---

## Disclaimer

UNDERCITY is a design and storytelling project. The city is fictional ("NOVA CITY"). All values, statuses and scenarios are illustrative and must not be used for real engineering or planning decisions.

---


**UNDERCITY: The City Beneath the City.**

---

## Licence

This project is licensed under the MIT Licence. See the [LICENSE](LICENSE) file for details.