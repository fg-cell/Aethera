# 🎮 AETHERIA — How to Play (with screenshots)

A complete visual walkthrough of **AETHERIA**, the massive 3D sky-archipelago game at **abdulinspace.com**.

![AETHERIA title screen](docs/screenshots/title-screen.png)

---

## 1. The goal

Climb the **Shattered Sky Archipelago** from the Spawn Meadows to the **Sky Temple**, defeat the **Void Warden** boss, and cross the finish gate. Along the way collect as many orbs as you can — they add to your high score.

The world is one long ascent: **z from 0 to −260** and **y from 0 to 52**, with 140+ hand-placed pieces across six zones. The whole path is optional to explore — orbs and checkpoints are scattered off the main line, and there is no timer. Go at your own pace: checkpoint flags save your respawn spot.

---

## 2. Screenshots

### Spawn Meadows (start zone)
![Gameplay in the Spawn Meadows](docs/screenshots/gameplay-meadows.png)

You start on a large floating island with trees, lamps, crystals and a sparkling crown-wearing hero. Orbs, gems, stars and coins float above platforms — touch them to collect them.

### The Void Warden (boss encounter)
![The Void Warden boss at the Sky Temple](docs/screenshots/void-warden-boss.png)

At the top of the Grand Stair, the **Void Warden** (a giant purple crowned figure with glowing red eyes) guards the finish gate. The gate stays **sealed** until the Warden falls.

### On a phone (portrait)
<img src="docs/screenshots/mobile-gameplay.png" alt="Mobile gameplay with joystick and jump button" width="300">

The virtual joystick (bottom-left) and jump button (bottom-right) appear automatically on touch devices. A hint suggests rotating to landscape for a wider view.

---

## 3. Controls

| Action | Keyboard | Touch / phone |
| --- | --- | --- |
| Move | **W A S D** or arrow keys | Drag the **left stick** |
| Jump | **Space** (release early for a short hop) | Tap the **jump button** |
| Double jump | Tap **Space** again in mid-air | Tap the **jump button** again |
| Orbit the camera | **Drag** the mouse, or **Q / E** | Drag on the scene |
| Pause | **P** or **Esc** | ⏸ button in the top-right HUD |
| Mute | **M** | Speaker button in the HUD |

---

## 4. The zones (in order)

| # | Zone | What happens there |
| --- | --- | --- |
| 1 | **Spawn Meadows** | Safe start island: trees, lamps, orbs, a wooden crate with a gem, and a stone step-path up the east side. A checkpoint waits at the top of the steps. |
| 2 | **Void Ferry Chain** | Moving platforms carry you across open sky between floating islands. Time your hops and grab the star in the middle. |
| 3 | **Spinner Canyon** | A wide earth arena with a sweeping spinner bar, a patrolling spiked hazard and cacti. Dodge the bar and hop the hazard. |
| 4 | **Bounce Spiral Tower** | A bounce pad launches you onto a rising spiral of platforms circling a tower. Ten platforms climb from y 13 up to y 26, with a checkpoint mid-way and crystals at the top. |
| 5 | **Sky Bridges West** | A chain of smaller western platforms over the void, guarded by a patrolling hazard, plus a final ferry platform. |
| 6 | **Lava Gauntlet** | Glowing lava slabs, stepping-stone islands and a hazard — then a **portal** that teleports you to the Crystal Peaks. |
| 7 | **Crystal Peaks** | A second bounce pad lifts you from y 34 to the y 39 peak island, then the **Grand Stair**: nine ascending steps with a hazard and a spinner, leading up to y 52. |
| 8 | **Sky Temple — Boss** | The Void Warden guards the finish gate. Defeat it to win. |

---

## 5. The Void Warden — boss fight

- The Warden rises in the Sky Temple arena (z ≈ −253) and turns to face you when you come within 14 units.
- **To hurt it:** jump onto its **head** (the purple cone/top) while falling. Each stomp deals 1 damage (it has **5 hearts**), bounces you upward, and the HUD toast shows the remaining hearts: `⚔ VOID WARDEN · ♥♥♥♥♥ · stomp his head!`
- **To avoid getting hurt:** don't touch its **body**. Touching it sends you back to your last checkpoint (you don't lose lives — AETHERIA has unlimited retries).
- **Shockwave:** every ~3.4 seconds the Warden slams the ground; if you are close (within ~4 units) when it slams, you get tossed into the air. Jump over the wave or use the momentum to land on its head.
- After **5 stomps** the Warden vanishes, fireworks burst, and the **finish gate** (which is hidden and sealed until then) appears. Step through it to win and bank your score.

![The finish gate opens](docs/screenshots/void-warden-boss.png)

---

## 6. Scoring, streak, high score & editions

When you win, the game saves a profile **on your device** (`localStorage` key `abdulinspace.profile.v1`):

- **🔥 Daily streak** — collect at least one orb on a calendar day and your streak grows by 1. Miss a day and it resets to 1. Your best streak is remembered. Streaks are also visible on the title screen.
- **🏆 High score** — on a win: `score = orbs collected + streak × 2` (streak bonus only applies once your streak is above 1). The best total is kept.
- **🎖️ Editions (ranks)** — based on your high score:
  - 0+ → **New Explorer**
  - 10+ → **Skywalker**
  - 25+ → **Orb Hunter**
  - 40+ → **Warden-Slayer**
  - 60+ → **Void-Born Legend**
- **📜 Local Legends** — a top-5 leaderboard of your best runs on this device.

The title, pause and win screens all show the profile panel. Press **💾 Save progress** any time to write it out immediately; it also auto-saves when you win or leave the page. Your data stays on your device — no account or server is involved.

---

## 7. Offline play

- On your first visit the game installs a **service worker** that caches every file.
- After that, AETHERIA starts with **no internet** — great for planes, trains and bad Wi-Fi.
- A small “⚡ Offline — still playable” chip shows if the connection drops.
- On Chrome/Edge/Android an **⬇ Install app (offline)** button appears on the title screen; on iPhone use **Share → Add to Home Screen**.
- Offline/PWA features need **HTTPS** (true on abdulinspace.com once deployed).

---

## 8. Tips & tricks

- You can **double jump** once in mid-air — use it to correct a mistimed leap.
- Release the jump button early for a shorter hop; hold it for max height.
- Falling below the world sends you back to your last **checkpoint** — you never lose progress.
- Collecting orbs off the main path is the fastest way to raise your score and climb editions.
- The Warden's head is reachable from the ground with a double jump, or by bouncing off the shockwave.
- Need a breather? Press **P** — the game pauses and the timer stops.
- On the title screen you can preview different colour looks by adding `?look=neon`, `?look=canyon`, `?look=candy`, `?look=frost`, `?look=dusk` or `?look=meadow` to the URL.

---

## 9. Under the hood (short version)

- **Engine:** three.js (bundled locally in `public/vendor`, no CDN), WebGL2.
- **Entry:** `public/index.html` → `public/main.js` → `public/game/world.js` builds every piece in `public/game/level.js`.
- **Custom logic:** `public/game/custom.js` adds the portal, arch, the Void Warden boss, streak/high-score/edition profile, and the save/install buttons.
- **Performance on phones:** lower pixel-ratio cap and smaller shadows on touch devices, wider portrait field of view.

See [README.md](README.md) for the project overview and [PUBLISHING.md](PUBLISHING.md) for deploying to abdulinspace.com.
