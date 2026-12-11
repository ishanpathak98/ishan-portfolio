# Ishan Pathak — portfolio

A scrollytelling portfolio: one fixed Three.js canvas reads scroll progress and
flies the camera through six chapters — intro, pipeline, console, experience,
projects, contact — behind a second atmospheric layer of matrix glyphs, flow
particles and a slow thermal plume.

## Stack

- Vite 5 + React 18 + TypeScript (strict)
- three, `@react-three/fiber` v8, `@react-three/drei` v9
- GSAP + ScrollTrigger, Lenis (synced: Lenis drives `ScrollTrigger.update`,
  ScrollTrigger writes progress into a shared scene state)
- Tailwind CSS 3
- React Bits components adapted into `src/components/reactbits/`

React Bits ships a few of these on Framer Motion, react-spring or ogl. To keep
the pinned stack intact and the bundle to one animation library, they are
re-implemented with the same names, props and behaviour on GSAP + canvas:
SplitText, BlurText, CountUp, TiltedCard, Magnet, ClickSpark, Particles — plus
KineticText, ScrambleText and Marquee for the type work.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # typecheck + production build
npm run preview    # serve dist locally
```

Node 20+ is expected. (Bun also works: `bun install && bun run dev`.)

## Structure

```
src/
  scene/        Lattice, JarvisCore, PipelineScene, CameraRig, Scene (fixed layer), SceneCanvas
  sections/     Hero, Pipeline, Console, Experience, Projects, Contact
  components/fx/         Atmosphere, LiquidDivider, Parallax
  components/hud/        HudPanel, MatrixRain, Gauge, Sparkline
  components/reactbits/  SplitText, BlurText, CountUp, TiltedCard, Magnet,
                         ClickSpark, Particles, KineticText, ScrambleText, Marquee
  data/         profile.ts, experience.ts, console.ts, projects.ts  ← all copy
  hooks/        useScrollProgress, useScrollVelocity, usePointerField,
                useDeviceTilt, useIsTouch
  public/resume/  Ishan-Pathak-Resume.pdf — the download linked in header, hero
                  and contact
```

## Motion layers

Five effects share one budget and one rule: each must say something about the
work, and all of them switch off under `prefers-reduced-motion`.

| Layer | Where | What it does |
| --- | --- | --- |
| Matrix atmosphere | `fx/Atmosphere` | One fixed canvas: falling glyphs in the outer thirds, curl-noise particle flow, thermal plume. Masked away from the reading column, DPR ≤ 1.5, paused on a hidden tab. |
| Particles | `fx/Atmosphere`, `reactbits/Particles` | Flow-field motes with short trails; the 2D fallback for low-power devices. |
| Fluid & pyro | `fx/Atmosphere`, `fx/LiquidDivider`, `.fluid-glow` | Plume gradients, drifting liquid chapter seams, a slow blurred glow behind contact. |
| Smear & motion blur | `.smear`, `useScrollVelocity` | Scroll velocity is damped into `--vel`; headline ghosts and a 1.15° skew lean with a flick and settle at rest. |
| Morphing | `fx/LiquidDivider` | Three sine layers morph between chapters on the GSAP ticker. |
| Parallax / 2.5D | `fx/Parallax`, `scene/CameraRig`, `usePointerField` | Transform-only layer drift with a shallow rotateX, a damped pointer that moves watermarks and headings at three depths, a camera that leans and rolls toward the cursor, plus the scroll-scrubbed 3D camera path. |
| JARVIS core | `scene/JarvisCore` | Ember reactor heart behind the page: a pulsing core, a wireframe shell, three counter-rotating rings and a dust halo. It turns toward the pointer and surges on a tap. One small group, no React work per frame. |
| Kinetic type | `reactbits/KineticText`, `ScrambleText`, `Marquee` | Masked word reveals, terminal-style decoding labels, and a velocity-aware ticker. |

## Design tokens

Defined once in `src/index.css` as RGB triplets and consumed by Tailwind and
the WebGL material colours:

| Token | Hex |
| --- | --- |
| base | `#0A0A0A` |
| surface | `#121212` |
| raised | `#191817` |
| ink | `#F4F1EA` |
| muted | `#8A8580` |
| line | `#262524` |
| ember (accent) | `#FF5C2B` |
| ember-dim | `#94361A` |

Type: Space Grotesk (display + body) and JetBrains Mono (technical labels) —
two families. Sizes are fluid `clamp()` utilities: `.type-mega`, `.type-display`,
`.type-title`, `.type-lead`, `.type-body`, `.type-label`, `.type-watermark`.

## Behaviour notes

- **Scroll:** Lenis smooths the wheel; `useScrollProgress` owns one
  document-wide ScrollTrigger and writes a 0–1 value into `sceneState`.
  `CameraRig` interpolates between chapter keyframes from that value.
  `useScrollVelocity` writes a damped velocity to CSS variables on the root,
  so skew and smear cost nothing in React renders.
- **Fallbacks:** reduced motion renders a static backdrop, a frozen atmosphere
  frame and native scroll. No WebGL renders the same static backdrop. Low-power
  devices (`hardwareConcurrency <= 4` or `deviceMemory <= 4`) get a 2D particle
  field instead of a WebGL context.
- **Touch:** horizontal drag orbits the scene with inertia
  (`touch-action: pan-y`, so vertical scroll still works), device tilt is
  applied where permitted, cards tilt toward the finger, taps fire
  `navigator.vibrate(10)` where supported.
- **Performance:** DPR capped at 1.5 on touch and 2 on desktop, instanced
  lattice and flow particles, lazy-loaded canvas chunk, fog instead of
  post-processing, transform-only parallax.
- **Accessibility:** all text is real DOM, canvases are `aria-hidden`, focus
  rings use the accent colour, skip link, semantic landmarks, kinetic headings
  keep their full accessible name.

## Deploy

### Vercel

1. Push the repo to GitHub.
2. Import it in Vercel. Framework preset: **Vite**. Build `npm run build`,
   output `dist`.
3. Add the domain, then set absolute `og:image` / `twitter:image` URLs in
   `index.html` (currently relative, which some crawlers reject).

### GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. Push to `main`; the workflow builds and deploys `dist`.
3. `vite.config.ts` uses `base: "./"`, so the same build works on a project
   path (`https://<user>.github.io/<repo>/`).

## Content

Résumé facts for the narrative chapters, and the PDF itself in
`public/resume/`. The featured case study is the PRAKRAMiS Advisors rebuild:
four real screenshots in `public/showcase/`, with copy read from that project's
README, `docs/ARCHITECTURE.md` and `content/site-content.json` — its repository
is private, so the card says that instead of linking nowhere. Below it, project
copy is read from the public repositories on `github.com/ishanpathak98`
(descriptions and READMEs). `src/data/projects.ts` holds the
nine written-up repositories, followed by one link to the full archive rather
than an index of every public repo. `repo` is `null` only where nothing is
published, and the card says so rather than linking nowhere.
