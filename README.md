# EduNexus Promo Video

A 60-second promotional video for EduNexus — a next-gen school management system for Nepal — built with Remotion (React-based video framework).

## Features

- Six cinematic scenes: Hook, Pain Points, Solution, Feature Showcase, Stats, and CTA
- Animated transitions using fade and slide effects between scenes
- Spring-physics animations with tuned presets (bouncy, snappy, smooth, heavy, etc.)
- Shared design token system for consistent colors, typography, gradients, and shadows
- Reusable components: ParticleField, GlassCard, GradientText, AnimatedIcon, Vignette, NoiseOverlay
- Poppins font loaded via `@remotion/google-fonts`
- Output: 1920x1080 @ 30fps MP4

## Scene Breakdown

| Scene | Duration | Purpose |
|---|---|---|
| HookScene | 0–5s | Attention-grabbing opening: "Is Your School Still in the Past?" |
| PainPointsScene | 5–15s | Traditional school management problems |
| SolutionScene | 15–25s | Introduce EduNexus as the solution |
| FeatureShowcase | 25–45s | Four personas / feature highlights |
| StatsScene | 45–52s | Social proof and metrics |
| CTAScene | 52–60s | Call to action |

## Tech Stack

- [Remotion](https://remotion.dev) 4.0.414
- React 18 + TypeScript 5
- `@remotion/transitions` — fade and slide transition presets
- `@remotion/google-fonts` — Poppins font

## Project Structure

```
edunexus-promo/
├── src/
│   ├── Root.tsx                  # Composition registration (1920x1080, 30fps, 1800 frames)
│   ├── EduNexusPromo.tsx         # Main composition with TransitionSeries
│   ├── components/
│   │   ├── HookScene.tsx
│   │   ├── PainPointsScene.tsx
│   │   ├── SolutionScene.tsx
│   │   ├── FeatureShowcase.tsx
│   │   ├── StatsScene.tsx
│   │   ├── CTAScene.tsx
│   │   └── shared/               # Reusable animated components
│   └── utils/
│       ├── design-tokens.ts      # Colors, typography, gradients, shadows
│       └── animations.ts         # fadeIn, cameraZoom, glowPulse, shake helpers
└── out/                          # Rendered MP4 output
```

## How to Run

```bash
cd edunexus-promo
npm install

# Open Remotion Studio (browser-based preview)
npm start

# Render to MP4
npm run build
# Output: out/edunexus-promo.mp4
```

Requires Node.js 18+ and a Chromium-based browser for the studio.
