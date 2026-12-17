# Oleh Shynkaryk — Portfolio

Personal portfolio of Oleh Shynkaryk, a Computer Science student at the University of Vienna
who builds AI products end to end: LLM agents, RAG and evaluations on Python backends, with
validation, tests and security from the start. The site presents four featured projects through
animated, scroll-driven scenes, two smaller projects as cards, then experience, education, skills
and contact details.

![Hero section with the shader background and the orbit scene](docs/screenshots/hero.jpg)

![Project section: the GitHub Project Analyst scene after it has played](docs/screenshots/project.jpg)

## Overview

The page is a single, statically prerendered route built with Next.js and React. A quiet,
slowly drifting terrain rendered in a fragment shader sits behind the whole page, and the hero
shows an orbiting system whose planets stand for the main areas of work. Each project has its own scene that assembles itself as the section comes into view.

### Sections

- **Hero.** Name, short introduction and an interactive orbit scene that grows in while the
  headline and introduction animate in.
- **Selected work.** Four featured projects, each with a summary, measured key numbers,
  technology stack, live demo and source links. On desktop the panel pins while its scene
  plays, then releases so the page scrolls normally in both directions; on phones the scene
  plays as it scrolls into view.
  - *SignalForge AI:* daily LLM pipeline that scores news into stock signals and publishes an
    honest walk-forward track record against a momentum baseline.
  - *SpecCheck:* tool-calling agent that checks requirements against datasheets; a rule engine
    decides and every result cites a verified quote.
  - *AI AppSec Reviewer:* deterministic engines plus LLM triage, risk scoring and
    ISO 27001 / IEC 62443 mapping.
  - *GitHub Project Analyst:* repository overview with a dependency graph of source files.
- **Also built.** Car Price Predictor (CatBoost, R² 0.90) and CloudOps Dashboard (self-healing
  Docker on Azure) as compact cards.
- **About.** Background, experience and education timelines, skills and languages.
- **Contact.** Email, links and a downloadable CV.

## Technology

| Area        | Tools                                                    |
| ----------- | -------------------------------------------------------- |
| Framework   | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling     | Tailwind CSS 4, `next/font` (Bricolage Grotesque, Instrument Sans) |
| Animation   | GSAP 3 (ScrollTrigger, SplitText, DrawSVG), Lenis smooth scrolling |
| 3D and WebGL | three.js, React Three Fiber, custom GLSL shaders        |

## Performance and robustness

The page is designed to stay smooth on older and low-cost hardware without removing or
simplifying any animation.

- **Adaptive quality.** A shared quality governor
  ([`components/perf/quality.ts`](components/perf/quality.ts)) picks a starting level from the
  device (CPU cores, memory, software rendering) and then tunes it from measured frame times.
  On high-density displays it lowers the pixel ratio of the hero orbit scene when needed, so
  motion and timing stay identical while the GPU load drops.
- **Cheaper compositing on slow devices.** At the lowest levels, translucent panels that blur
  the moving background switch to near-solid fills, removing a per-frame blur pass.
- **WebGL fallback.** Both canvases are wrapped in an error boundary. If WebGL is unavailable or
  fails to start, a static background is shown and the rest of the page works as usual.
- **Work only where it is visible.** The hero scene stops rendering once it leaves the
  viewport; project timelines are built once and only ever play forward.
- **Search and sharing.** Canonical URL, Open Graph and Twitter metadata, a social preview
  image generated at build time (`app/opengraph-image.tsx`), `robots.txt`, `sitemap.xml` and
  JSON-LD person data.
- **Accessibility.** All motion respects `prefers-reduced-motion`, navigation is fully keyboard
  accessible with a skip link, and the hero stays readable without JavaScript.

## Project structure

```
app/
  layout.tsx              Root layout, fonts, metadata, smooth scrolling
  page.tsx                Page composition
  globals.css             Theme tokens and shared styles
components/
  background/             Full-page background shader
  hero/                   Hero section and orbit scene
  projects/               Project panels, content and animated scenes
  about/  contact/  nav/  Remaining sections and navigation
  motion/                 Reusable scroll-reveal hook
  perf/                   Render-quality governor and WebGL boundary
public/
  cv.pdf
docs/screenshots/         Images used in this README
```

Project content (titles, summaries, key numbers, stacks and links) lives in
[`components/projects/data.ts`](components/projects/data.ts); each scene is a self-contained
component in [`components/projects/scenes`](components/projects/scenes) that exports its view
and a GSAP timeline.

## Getting started

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

The development server runs at http://localhost:3000.

| Command         | Description                            |
| --------------- | -------------------------------------- |
| `npm run dev`   | Start the development server           |
| `npm run build` | Create an optimized production build   |
| `npm run start` | Serve the production build             |
| `npm run lint`  | Run ESLint                             |

## Deployment

The site prerenders to static content and can be deployed to any platform that supports
Next.js, such as Vercel, with the default build settings.

## Contact

- GitHub: [olegicks](https://github.com/olegicks)
- LinkedIn: [Oleh Shynkaryk](https://www.linkedin.com/in/oleh-shynkaryk-090134283/)
- The email address and CV are available in the contact section of the site.
