# Vignesh S — Personal "Talking-Video" Portfolio

A production-ready personal portfolio website for **Vignesh S** (Java Full Stack Developer), engineered according to the "Talking-Video" Personal Portfolio Master Specification.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19 & TypeScript
- **Styling:** Tailwind CSS 4 with custom design tokens (`--paper: #f4f2ee`, `--card: #ffffff`, `--ink: #0d0d0d`, `--ease`)
- **Smooth Scroll:** Lenis (`lenis`)
- **Typography:** Self-hosted Next.js Google font optimization:
  - *Inter Tight* for high-density modern body & display text
  - *Instrument Serif* for editorial italic accent headers
  - *JetBrains Mono* for engineering labels, indices, and tech tags
- **Zero Heavy Runtime Assets:** No WebGL/Three.js, no GSAP, no image CDNs; first-load JS kept around 130 kB.

---

## 🚀 How to Run the Site

### Prerequisites
- Node.js 18+ (tested with Node v24)
- npm or pnpm

### Quickstart
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Open browser at
# http://localhost:3000
```

### Production Build
```bash
# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 📐 Sections Architecture

| # | Section | Component | Description & Key Interactions |
|---|---|---|---|
| **00** | **Navigation** | `Navigation.tsx` | Sticky frosted glass pill, 2px top scroll-progress bar, 360° spinning initials badge, active section slider, mobile full-screen clip-path overlay. |
| **01** | **Hero** | `Hero.tsx` | Centered 3D character video (`hero.mp4` / `hero.webm`) blending seamlessly into paper via `multiply`, ghost name backdrop, resume role header, play/pause sound controls with autoplay blocker detection. |
| **02** | **About** | `About.tsx` | 3-column layout featuring an interactive hanging lanyard ID card with damped pendulum swing physics, 3D hover/touch card flip, verbatim resume summary, and verified credentials. |
| **03** | **Skills** | `Skills.tsx` | "The periodic table of my stack": 8-column elemental grid with atomic numbers, 2-letter symbols, category filter chips, and sticky 320px Inspector panel with brand logos. |
| **04** | **Work** | `Work.tsx` | Expanding accordion gallery (`flex: 8` on focus/hover), 2-column feature breakdowns, verified links, and grayscale pure CSS/JSX illustrative mini-UIs. |
| **05** | **Certifications** | `Certifications.tsx` | Ink-flood index: left sticky header with interactive rows that flood with ink from left to right (`scaleX 0 → 1`) on hover. |
| **06** | **Experience & Education** | `Experience.tsx` | Unified chronological path with a dynamic scroll-linked drawing spine that lights up each milestone stop. Ends with "Next — Your team?". |
| **07** | **Achievements** | `Achievements.tsx` | Viewport-pinned horizontal gallery with smooth track translation, progress gauge, brand glow tiles, and 1.4s `easeOutQuart` numerical counters. |
| **08** | **Contact & Footer** | `Contact.tsx` | Hopping bouncy letter headline, copy-to-clipboard email chip with `aria-live` feedback, direct phone/GitHub/LinkedIn channels, and spinning "Say Hello" badge. |

---

## 🎬 How to Rebuild Hero Video Assets

The project includes an automated Python pipeline in `scripts/build-hero-assets.py`:

```bash
# Run the pipeline script
python scripts/build-hero-assets.py
```

### Pipeline Workflow:
1. **Face & Portrait Export:** Loads the source headshot, crops to a 480×600 ratio, and saves `public/portrait-bust.webp` and `public/og.jpg` (1200×630).
2. **Neural Speech Generation:** Generates the intro speech audio using Edge-TTS (`en-IN-PrabhatNeural` natural male voice):
   *"Hi, I'm Vignesh. I'm a Java full-stack developer. I build responsive web applications, interactive websites, and Spring Boot backends."*
3. **Studio Backdrop Whitening:** Whitens backdrop pixels to blend directly with the `--paper` background.
4. **Encoding:** Uses FFmpeg to export:
   - `public/hero/hero.mp4` (H.264, yuv420p, CRF 24, AAC 96k, +faststart)
   - `public/hero/hero.webm` (VP9, CRF 36, Opus 80k)

---

## ⚖️ Credits & Licenses

- **Fonts:** Inter Tight & Instrument Serif (SIL Open Font License 1.1), JetBrains Mono (Apache 2.0).
- **Brand Icons:** Devicon / Simple Icons / official vector paths used under MIT / CC0 / Fair Use developer brand guidelines.
- **Lenis:** Smooth scroll library by Studio Freight under MIT License.
