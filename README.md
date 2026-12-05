# Wild Bounty

A modular, browser-based Wild West slot-game demo using Vite, Three.js, GSAP and Howler.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Test
```bash
npm test
```

## Architecture
- `src/core`: application orchestration
- `src/three`: Three.js scene setup
- `src/game`: slot rules and virtual-credit calculations
- `src/ui`: DOM-based reel and interface components
- `src/data`: symbols, paylines and configuration
- `src/audio`: sound wrapper
- `public/assets`: licensed art, fonts and audio

## Add sound
Place licensed audio files in `public/assets/audio/`, then configure `Howl` sources in `src/audio/AudioManager.js`.

## Add artwork
Place optimized textures, GLB models and UI artwork in `public/assets/`. Extend `AssetLoader.js` when model loading is added.

## Notes
This is an entertainment prototype using virtual credits and client-side random outcomes. It is not suitable for real-money wagering, payments, or production gambling. For a commercial game, obtain legal review and use independently audited, server-authoritative game logic.
