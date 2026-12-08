# UNDERCITY

### The City Beneath the City.

UNDERCITY is an interactive website about the hidden systems that would keep a city running in 2100: water, power, transport, digital networks, waste and urban climate. It is built as a digital exhibition rather than a dashboard. Visitors read the story, explore the six systems, trace how they depend on each other, and build their own 2100 city to see what each choice costs.

It started as a student's question: what would a city look like in 2100 if we built the parts nobody sees? This project is the answer, built with React and TypeScript.

> All figures and scenarios on this site are illustrative. The city is fictional, the planner outputs are not engineering designs, and the source links point to real reports for the real numbers.

**Live site:** https://under-city.vercel.app/

---

## Features

- **Hero** with a cobalt background and the 2100 city skyline. On phones, the skyline sits behind the headline.
- **Loading screen** with an animated underground-layer symbol.
- **Intro**, "Above ground, a city looks simple.", with three sourced figures about urban waste, mobile connectivity and urban heat.
- **Six systems**: water, power, mobility, connectivity, waste and urban climate. Each card has a 2100 artwork, a short description and a link to a source report.
- **Connection map**: an interactive network showing how the six systems and "The City" depend on each other, with a detail panel for each node.
- **City Planner**: choose a population (2M, 8M, 20M), a goal (carbon-neutral, water-secure, heat-resilient) and a priority (fast transit, green space, cheap energy). The skyline image, readout and weak point update to match. The 27 combinations each have their own image and their own weak point.
- **24-hour timeline**: four moments of the day, from 06:00 to 00:00, with a day-to-night background change and illustrative activity figures.
- **Archive**: four editorial panels, Surface, Shallow Networks, Transport Layer and Deep Layer, each with its own image.
- **Closing section** and a minimal footer.
- **Responsive layout**: desktop first, with a separate phone layout below 768px.

---

## Tech Stack

| Area | Tools |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Graphics | Inline SVG and WebP images |
| Icons | Lucide React |
| Fonts | Instrument Serif (headings), DM Sans (interface and body) |
| Hosting | Vercel |

No backend, database or authentication. Everything runs in the browser.

---

## Getting Started

**Requirements:** Node.js 18 or higher

```bash
# 1. Clone the repository
git clone [your GitHub repo link].git
cd undercity

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Contributing

Before you change anything, read these files in order:

1. [Contribution_setup.md](Contribution_setup.md)
2. [Rules.md](Rules.md)
3. [contributions.md](contributions.md)
4. [changes.md](changes.md)

### Other commands

```bash
npm run build     # type-check and create a production build in /dist
npm run preview   # preview the production build locally
```

---

## Project Structure

```text
undercity/
├── public/                       # Images served as-is (hero, cards, archive, planner)
│   ├── hero-city.webp
│   ├── card-*.webp
│   ├── archive-*.webp
│   ├── closing-plate.webp
│   └── planner-{pop}-{goal}-{priority}.webp   # 27 planner images
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── Hero.tsx
│   │   ├── IntroSection.tsx
│   │   ├── SystemsGrid.tsx
│   │   ├── SystemCard.tsx
│   │   ├── ConnectionMap.tsx
│   │   ├── CityPlanner.tsx
│   │   ├── CityTimeline.tsx
│   │   ├── Archive.tsx
│   │   ├── ClosingSection.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── systems.ts            # Six systems: text, artwork, report links
│   │   ├── network.ts            # Connection map data
│   │   └── planner.ts            # Planner options, defaults, weak points
│   ├── styles/
│   │   └── globals.css           # Colour variables, fonts, base styles
│   ├── App.tsx
│   └── main.tsx
├── CLAUDE.md                     # Project rules for AI-assisted development
├── SPEC.md                       # Full design and development specification
├── tailwind.config.js
└── vite.config.ts
```

Sample and illustrative data lives in `src/data/`, not inside components.

---

## The City Planner

The planner is the most interactive part of the site. It has three choices, which give 27 combinations:

| Choice | Options |
|---|---|
| Population | 2M, 8M, 20M |
| Goal | Carbon-neutral, Water-secure, Heat-resilient |
| Priority | Fast transit, Green space, Cheap energy |

- The page starts with nothing selected. The image and weak point appear once all three choices are made.
- Each combination loads its own image from `public/` using the pattern `planner-{pop}-{goal}-{priority}.webp`, for example `planner-8m-water-transit.webp`.
- Each combination has its own weak point, stored in `src/data/planner.ts` under the key `{pop}-{goal}-{priority}`.
- Reset clears all three choices.

To add or change a weak point, edit the `weakPoints` object in `src/data/planner.ts`. The key must match the file name pattern exactly, in lowercase.

---

## Design System

**Typography**

- Display: Instrument Serif, for headings, with italics for emphasis
- Interface and body: DM Sans, for navigation, labels, body text and controls

**Colour palette**

| Colour | Hex | Usage |
|---|---|---|
| Warm ivory | `#F1EDE2` | Main background |
| Paper white | `#FAF8F1` | Cards and text on dark |
| Electric blue | `#174BFF` | Primary highlights, hero background |
| Deep cobalt | `#1035B9` | Maps and illustrations |
| Almost black | `#08090C` | Dark sections and body text on light |
| Water blue | `#35A9FF` | Water system |
| Signal orange | `#F07838` | Power and warnings |
| Earth brown | `#80634C` | Mobility and geological layers |
| Waste green | `#789B70` | Waste and drainage |

Text on light backgrounds is set to near-black for readability. Labels and body copy are kept at 13px or larger.

---

## Page Flow

1. Hero: *The city you see. The city you don't.*
2. Intro: *Above ground, a city looks simple.*
3. Six Systems
4. Connection map: *Nothing works on its own.*
5. City Planner: *Build a 2100 city.*
6. 24-hour timeline
7. Archive: *Every layer has a story.*
8. Closing: *You walk above it. It works beneath you.*
9. Footer

---

## Sources

The figures and report links on the site come from these sources:

- World Bank, *What a Waste 3.0*: https://www.worldbank.org/en/programs/tokyo-development-learning-center/brief/what_a_waste_3
- ITU, *Measuring Digital Development: Facts and Figures 2025*: https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/
- UN-Habitat, *World Cities Report 2024*: https://unhabitat.org/world-cities-report-2024-cities-and-climate-action
- IEA, *Modernising Grids in the Age of Electricity*: https://www.iea.org/reports/modernising-grids-in-the-age-of-electricity
- ISO, *Smart city mobility*: https://www.iso.org/transport/smart-city-mobility
- Xylem, *Rethinking Resilience*: https://www.xylem.com/en-us/resources/blog-posts/making-waves/rethinking-resilience-how-utilities-are-delivering/

---

## Deployment

The site is deployed on Vercel from the `main` branch.

1. Push changes to GitHub: `git add . ; git commit -m "your message" ; git push`
2. Vercel rebuilds automatically and publishes the new version.

To check a deployment, open the project in Vercel, go to **Deployments**, and compare the latest commit message with your last push.

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a branch: `git checkout -b your-change`
3. Make your change and run `npm run build` to check it compiles.
4. Commit, push, and open a pull request.

Please keep copy, figures and sources accurate. If you add a number, add its source.

---

## Disclaimer

UNDERCITY is a design and storytelling project. The city is fictional ("NOVA CITY"). All values, statuses, scenarios and planner outcomes are illustrative and must not be used for real engineering or planning decisions.

---


<<<<<<< HEAD
=======
---

>>>>>>> b961f9cc2be09f92324e1cd861f3a5f7b168d8a7
**UNDERCITY: The City Beneath the City.**

---

## Licence

This project is licensed under the MIT Licence. See the [LICENSE](LICENSE) file for details.cl