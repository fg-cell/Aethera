# AETHERIA — https://abdulinpace.vercel.app/

A massive explorable 3D sky archipelago built with three.js. Climb from the Spawn Meadows to the Sky Temple, defeat the Void Warden boss, and chase your daily streak.

![Three.js](https://img.shields.io/badge/three.js-r170-black) ![PWA](https://img.shields.io/badge/PWA-offline--ready-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

## Play

- **Live:** https://abdulinspace.vercel.app
- **How to play (screenshots + walkthrough):** [HOW-TO-PLAY.md](HOW-TO-PLAY.md)

![AETHERIA title screen](docs/screenshots/title-screen.png)

| Spawn Meadows | Void Warden boss | Phone (portrait) |
| --- | --- | --- |
| ![Gameplay in the Spawn Meadows](docs/screenshots/gameplay-meadows.png) | ![Void Warden boss at the Sky Temple](docs/screenshots/void-warden-boss.png) | <img src="docs/screenshots/mobile-gameplay.png" alt="Mobile gameplay" width="180"> |

## How the game works

1. **Start** — press Play on the title screen. You appear on the Spawn Meadows island.
2. **Climb** — follow the floating islands forward (−z) through Spawn Meadows, the Void Ferry chain, Spinner Canyon, the Bounce Spiral Tower, Sky Bridges West, the Lava Gauntlet, the portal to the Crystal Peaks and up the Grand Stair to the Sky Temple.
3. **Collect** — touch orbs, coins, gems and stars for points; touch checkpoint flags to set your respawn point.
4. **Boss** — at the Sky Temple, stomp the **Void Warden's head 5 times** while dodging its shockwave and body. The finish gate stays sealed until it falls.
5. **Win** — step through the gate. Your **high score** = orbs + streak bonus, your rank (**edition**) updates, and your run joins the local top-5 board.
6. **Come back daily** — collect at least one orb each day to grow your 🔥 **streak** (missing a day resets it). Everything saves on your device, and the game works fully offline.

## Features

- **Huge 3D world** — 140+ hand-placed pieces across 6 zones: Spawn Meadows, Void Ferry chain, Spinner Canyon, Bounce Spiral Tower, Lava Gauntlet, Portal Peaks and the Grand Stair.
- **Boss encounter — Void Warden** at the Sky Temple: stomp its head 5 times while dodging shockwaves to unlock the finish gate.
- **Daily streak 🔥** — play once a day to grow it (best streak tracked).
- **High score & editions 🏆** — New Explorer → Skywalker → Orb Hunter → Warden-Slayer → Void-Born Legend, plus a local top-5 leaderboard.
- **Phone-first controls 📱** — virtual joystick + jump button, safe-area layout, portrait FOV, reduced GPU load on touch devices.
- **Works offline ⚡** — installable PWA with a service worker (`public/sw.js`) that precaches the whole game.
- **42 orbs, 10 checkpoints, portals, moving platforms, spinners, hazards, double jump.**
- **Zero dependencies to install** — three.js is bundled in `public/vendor`.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | WASD / arrows | Left stick |
| Jump / double jump | Space | Right button |
| Orbit camera | Drag, Q / E | Drag |
| Pause, mute | P / Esc, M | HUD buttons |

## Project structure

```
public/            ← deploy this folder
  index.html       entry page, import map, service-worker registration
  main.js          engine wiring
  styles.css       HUD + responsive phone layout
  theme.css        colour looks
  manifest.webmanifest
  sw.js            offline cache
  engine/          renderer, input, loop, audio, particles, look, settings
  game/            level.js (the world), custom.js (boss + streaks), pieces, player, camera, hud, world, scenery
  vendor/          bundled three.js + addons
PUBLISHING.md      deployment guide (Cloudflare / Netlify / Nginx)
serve.mjs          tiny local preview server
wrangler.jsonc     Cloudflare static-assets config
```

## Editing the game

- **The world** lives in [public/game/level.js](public/game/level.js) — a list of `{ type, at: [x, y, z], ... }` pieces.
- **Custom pieces and rules** (Void Warden, portal, arch, streak/high-score hooks) live in [public/game/custom.js](public/game/custom.js).
- **Looks** are CSS variables in [public/theme.css](public/theme.css).
- After changing files, bump `VERSION` in `public/sw.js` so installed phones pick up the update.

## Deploying

See [PUBLISHING.md](PUBLISHING.md). The live site is hosted on Vercel at **https://abdulinspace.vercel.app** (import the repo, framework preset **Other**, output directory **`public`**, no build command). For the custom domain `abdulinspace.com`, add it under Vercel → Project → Domains. HTTPS is required for offline/PWA features.

## License

MIT — see [LICENSE](LICENSE).
