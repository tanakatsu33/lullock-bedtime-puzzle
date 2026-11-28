[![make.fun · u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/tanakatsu33/lullock-bedtime-puzzle/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/tanakatsu33/lullock-bedtime-puzzle/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

# Lullock
A small observatory for letting go. Settle five botanical glass rings around a sleepy moon. The warm landscape deepens into indigo, the synthesized chord softens, and the puzzle becomes a short breathing ritual. Original canvas art and synthesized sound; no libraries, downloads, points, deadlines, or losing.

## Play
Drag a ring until its unique golden seam meets the star at the top. Release nearby and it eases home with a quiet tone. Click a ring and use **← / →** or the mouse wheel; **Tab / ↑ / ↓** select another ring. Settled rings remain home. A faint outer glow records your passage without numbers.

Sound begins with your first input. **M** toggles mute. After all rings settle, follow approximately four seconds inward and six outward for three breaths. **Esc** or a click skips the cue. The final screen stays still; reload for a fresh session.

## Run locally
With Node 22.18 or newer:

```
node serve.ts
```

Open `http://localhost:8080`. Any static server serving `game/` also works, including offline desktop Chrome. No installation or build step is needed.

To produce the hand-in:

```
MAKEFUN_OUTPUT_DIR=/tmp/lullock-output node main.ts
```

## File map
- `game/index.html`: accessible canvas shell and local module entry.
- `game/src/main.js`: boot, session transitions, fixed-step loop.
- `game/src/dial.js`: concentric rings, home detection and easing.
- `game/src/dusk.js`: smoothly interpolated light and quieting curve.
- `game/src/breathing.js`: inward/outward phases and closing sequence.
- `game/src/render.js`: original procedural landscape, glass dial, moon and lettering.
- `game/src/audio.js`: WebAudio chord, filtered noise and settle tones.
- `game/src/input.js`: pointer, wheel and keyboard controls.
- `game/src/shots.js`: seeded, frozen scenes for reproducible screenshots.
- `shots.json`, `screenshots/`: four real browser renders, from evening to sleep.
- `tools/capture.mjs`: browser capture and interactive smoke tests (uses a locally available Playwright installation, not a game dependency).
- `main.ts`: copies the static app and images, writes the canonical dossier with kit caps.
- `serve.ts`: standard-library development server.
- `vendor/makefun-game.ts`: unchanged kit dossier builder.

The screenshot queries are `?shot=start&seed=1`, `?shot=dusk&seed=1`, `?shot=breath&seed=1`, and `?shot=sleep&seed=1`. They use the normal renderer with fixed state and no animation drift.

MIT licensed; see `LICENSE`.
