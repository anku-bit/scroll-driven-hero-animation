# ItzFizz — Scroll-Driven Hero Section Animation

A premium scroll-driven hero animation built with **Next.js**, **GSAP ScrollTrigger**, and **Tailwind CSS**.

## Features

- **Hero section layout** — full viewport, letter-spaced headline, impact statistics
- **Load animations** — staggered letter reveal (Bebas Neue), stat cards fade-in, car entrance
- **Scroll-driven animation** — car moves + rotates, headline parallax, stats fade, all tied to scroll progress via GSAP ScrollTrigger scrubbing
- **Performance** — only `transform` / CSS `set` on scroll, no reflows
- **Design** — dark luxury aesthetic, acid-green accents, noise texture, grid overlay

## Tech Stack

| Tool | Usage |
|------|-------|
| Next.js 14 | React framework |
| GSAP 3 + ScrollTrigger | Scroll-driven & intro animations |
| Tailwind CSS | Utility styling |
| Google Fonts (Bebas Neue + DM Sans) | Display + body typography |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## Project Structure

```
hero-scroll-animation/
├── components/
│   └── HeroSection.jsx     ← All animation logic lives here
├── pages/
│   ├── _app.js
│   └── index.js
├── styles/
│   └── globals.css         ← CSS variables, fonts, base styles
├── next.config.js
├── tailwind.config.js
└── package.json
```

## Animation Details

### On Load (GSAP Timeline)
| Element | Animation | Delay |
|---------|-----------|-------|
| Nav items | Fade + slide down | 0.1s |
| Tagline | Fade + slide right | 0.8s |
| Letters (14 chars) | 3D flip-in, staggered | 0.3s |
| Car | Scale + fade in | 0.5s |
| Stat cards | Slide up, staggered | 1.0s |

### On Scroll (ScrollTrigger scrub: 1.2)
| Element | Effect |
|---------|--------|
| Car | `translateX +220px`, `translateY -30px`, `rotate +6deg`, `scale -18%` |
| Headline | `translateY -80px`, fade out 60% |
| Stats | `translateY -50px`, fade out 80% |
| Overlay | Darkens to 70% opacity |

## GitHub Pages Deployment

```bash
npm install --save-dev gh-pages

# In package.json add:
# "export": "next build && next export"
# "deploy": "gh-pages -d out"

npm run export
npm run deploy
```
