# Rana Pratap Singh — Full Stack Developer Portfolio

Developer portfolio built with **Next.js 16 (App Router)**, **React 19**, and **TypeScript**, featuring a custom **WebGL 1.0 depth-displacement 3D portrait**, a **multi-cursor HTML5 `<canvas>` wireframe assembly engine**, modular CSS3 design tokens, and full `prefers-reduced-motion` + keyboard accessibility support.

---

## Architecture & Highlights

- **WebGL 2.5D/3D Portrait (`usePortraitWebGL`):** Custom GLSL vertex & fragment shaders sampling `public/images/profile.png` and `public/images/profile-depth.png` for mouse parallax, finite-difference normal estimation, crimson rim lighting, and cool-white specular highlights, with an automatic `<img>` fallback if WebGL is unavailable or reduced motion is enabled.
- **Multi-Cursor Wireframe Swarm (`useWireframeSwarm`):** Full-viewport `<canvas>` engine (`34` desktop / `12` mobile cursors, DPR-capped at `2`) orchestrating the 900ms preloader orbit & burst, `IntersectionObserver`-staggered `[data-wireframe]` bounding-box tracing, and the footer `#swarm-dock` vortex.
- **4-Plane 3D HUD Stage & Tilt (`useTilt3D`):** `0.08` lerp mouse-tilt on the portrait rig and `#manifesto-card` with viewport gating and `visibilitychange` pausing.
- **Accessible Interactions:** Scroll-linked word illumination (`PhilosophySection`), one-shot cubic ease-out `0% → 100%` execution counter (`ExperienceSection`), portaled project detail dialog with `Tab` focus trap and background `inert` isolation (`ProjectModal` + `useFocusTrap`), clipboard email copy, live `Asia/Kolkata` IST clock, and responsive mobile navigation drawer.

---

## Directory Structure

```text
Portfolio/
├── public/
│   └── images/
│       ├── profile.png                  # Hero 3D portrait diffuse image
│       └── profile-depth.png            # Hero WebGL depth map texture
├── src/
│   ├── app/
│   │   ├── globals.css                  # Ordered modular CSS entry
│   │   ├── icon.svg                     # SVG favicon
│   │   ├── layout.tsx                   # Root layout, next/font/google, Metadata & AgenticProvider
│   │   ├── page.tsx                     # Server Component composing sections
│   │   └── robots.ts                    # App Router /robots.txt
│   ├── components/
│   │   ├── effects/                     # Preloader, WireframeSwarmCanvas, WireframeSwarmLayer
│   │   ├── layout/                      # Navbar, Footer
│   │   ├── sections/                    # Hero, Philosophy, ShippedWork, Experience, Manifesto, Toolkit
│   │   └── ui/                          # CopyEmailButton, IstClock, MarqueeStrip, ProjectModal
│   ├── context/
│   │   └── AgenticContext.tsx           # Agentic Mode preference & reactive prefers-reduced-motion
│   ├── data/                            # Typed portfolio metadata & projects dataset
│   ├── hooks/                           # usePortraitWebGL, useTilt3D, useWireframeSwarm, useFocusTrap
│   ├── lib/shaders/                     # Custom WebGL GLSL shaders
│   ├── styles/                          # tokens.css, base.css, layout.css, components.css
│   └── types/                           # TypeScript interfaces
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites
- **Node.js** v20+
- **npm**

### Install & Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality & Production Build
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Deployment

Configured for seamless deployment on **Vercel** using the standard **Next.js** framework preset (`npm run build`).
