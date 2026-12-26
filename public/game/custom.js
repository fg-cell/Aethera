// YOUR EXTENSION FILE. Add a new piece type or a special rule here when the presets in
// game/level.js are not enough. Nothing else needs to change. The README lists `kit` and `game`.

// ---- Shared boss state (Void Warden) ----
let wardenDefeated = false;
let wardenHp = 5;

// ---- Player profile: daily streak, high score, local leaderboard, edition ----
const PROFILE_KEY = "abdulinspace.profile.v1";
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function loadProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (p && typeof p === "object") return { streak: 0, lastDay: "", bestStreak: 0, highScore: 0, runs: [], ...p };
  } catch { /* storage blocked: fresh profile */ }
  return { streak: 0, lastDay: "", bestStreak: 0, highScore: 0, runs: [] };
}
function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch { /* storage blocked */ } }
function touchStreak() {
  const p = loadProfile();
  const today = dayStr();
  if (p.lastDay !== today) {
    const yesterday = dayStr(new Date(Date.now() - 86400000));
    p.streak = p.lastDay === yesterday ? (p.streak || 0) + 1 : 1;
    p.lastDay = today;
    p.bestStreak = Math.max(p.bestStreak, p.streak);
    saveProfile(p);
  }
  return p;
}
function editionFor(score) {
  if (score >= 60) return { name: "Void-Born Legend", next: null };
  if (score >= 40) return { name: "Warden-Slayer", next: "60 pts → Void-Born Legend" };
  if (score >= 25) return { name: "Orb Hunter", next: "40 pts → Warden-Slayer" };
  if (score >= 10) return { name: "Skywalker", next: "25 pts → Orb Hunter" };
  return { name: "New Explorer", next: "10 pts → Skywalker" };
}
let lastWinNewRecord = false;
function renderPanels() {
  const p = loadProfile();
  const ed = editionFor(p.highScore);
  const top = [...(p.runs || [])].sort((a, b) => b.s - a.s).slice(0, 5)
    .map((r, i) => `<li>#${i + 1} · ${r.s} pts · ${r.t} · ${r.d}</li>`).join("") || "<li>No finished runs yet — reach the Sky Temple!</li>";
  const fmt = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
  const html = `<div class="aether-panel">
    <div class="aether-row"><span>🔥 Streak</span><b>${p.streak || 0} day${p.streak === 1 ? "" : "s"}</b><span class="aether-muted">best ${p.bestStreak || 0}</span></div>
    <div class="aether-row"><span>🏆 High score</span><b>${p.highScore || 0}</b><span class="aether-muted">${ed.name}</span></div>
    ${lastWinNewRecord ? `<div class="aether-record">★ New high score! ★</div>` : ""}
    <div class="aether-edition">Edition: <b>${ed.name}</b>${ed.next ? ` <span class="aether-muted">· next: ${ed.next}</span>` : ""}</div>
    <div class="aether-board"><span class="aether-muted">Local Legends (this device)</span><ol>${top}</ol></div>
    <div class="aether-muted aether-note">Play once a day to grow your streak. Scores save on this device.</div>
  </div>`;
  document.querySelectorAll(".aether-panel-slot").forEach((el) => { el.innerHTML = html; });
}

// New piece types. Use one in level.js like any preset: { type: "portal", at: [0, 0, 4], to: [0, 6, -20] }
// build(piece, kit) returns { mesh, solid, touch, onTouch, onLand, update, reset }; all but mesh are optional.
export const pieces = {
  // Example: a glowing ring that teleports the player to `to`.
  portal(piece, kit) {
    const ring = kit.mesh(kit.part(new kit.THREE.TorusGeometry(0.9, 0.12, 8, 24), piece.color ?? "accent", [0, 1.1, 0]), "glow");
    return {
      mesh: kit.group(ring, kit.mesh(kit.cylinder(1, 0.1, "stone", [0, 0.05, 0]))),
      touch: kit.on(1.2, 2.2, 1.2), // the box that triggers onTouch: width, height, depth, standing on `at`
      // solid: kit.on(1, 2, 1) would make it something the player bumps into
      onTouch(game) {
        game.player.reset(piece.to);
        game.sound("checkpoint");
        game.burst(game.player.position);
      },
      update(self, time) { ring.rotation.y = time * 2; },
    };
  },

  // Void Warden — Sky Temple boss. Jump on its head 5 times; touching its body hurts.
  warden(piece, kit) {
    const T = kit.THREE;
    const body = kit.mesh([
      kit.box(2.6, 2.8, 2, "#3a2380", [0, 1.6, 0]),
      kit.box(1.9, 1.6, 1.5, "#4a2da0", [0, 3.9, 0]),
      kit.cone(1.5, 1.4, "#6b3fd4", [0, 5.1, 0]),
      kit.ball(0.36, "danger", [-0.45, 4.15, -0.85]),
      kit.ball(0.36, "danger", [0.45, 4.15, -0.85]),
      kit.box(0.5, 1.9, 0.5, "#3a2380", [-1.7, 1.6, 0]),
      kit.box(0.5, 1.9, 0.5, "#3a2380", [1.7, 1.6, 0]),
      kit.ball(0.55, "accent", [0, 6.1, 0]),
    ], "matte");
    const glowMesh = kit.mesh(kit.ball(0.8, "danger", [0, 2.1, 0]), "glow");
    const mesh = kit.group(body, glowMesh);
    const root = piece.at ?? [0, 52, -256];
    let slamT = 0, lastHit = -9;
    return {
      mesh,
      solid: kit.on(3, 3.4, 2.4),
      touch: kit.on(3.4, 6.4, 2.8),
      onTouch(game) {
        const pp = game.player.position;
        const headY = root[1] + 5.2, feetY = pp.y;
        const falling = (game.player.velocity?.y ?? 0) <= 0.5;
        const onHead = feetY > headY - 1.6 && feetY < headY + 1.6;
        if (wardenDefeated) return;
        if (game.time - lastHit < 0.7) return;
        if (onHead && falling) {
          wardenHp--;
          lastHit = game.time;
          game.player.velocity.y = 13;
          game.sound("bounce");
          game.burst([pp.x, pp.y + 1.2, pp.z]);
          game.say(`VOID WARDEN — ${wardenHp} ${wardenHp === 1 ? "hit" : "hits"} left!`);
          if (wardenHp <= 0) {
            wardenDefeated = true;
            const gp = game.pieces.find((q) => q.type === "finish");
            if (gp) gp.group.visible = true;
            game.say("The Void Warden falls! The Sky Temple gate is open!");
            game.sound("win");
            for (let i = 0; i < 4; i++) game.burst([root[0] + (i - 1.5) * 2, root[1] + 3 + i, root[2]]);
          }
        } else {
          lastHit = game.time;
          game.die();
          if (game.says) { /* noop */ }
          game.say("The Warden strikes! Land on its head!");
        }
      },
      update(self, time, dt, game) {
        if (wardenDefeated) { self.group.visible = false; return; }
        self.group.visible = true;
        const p = game?.player?.position;
        const near = p && Math.hypot(p.x - root[0], p.z - root[2]) < 14 && Math.abs(p.y - root[1]) < 6;
        const t = time;
        self.group.position.y = root[1] + Math.sin(t * 1.8) * 0.35;
        self.group.rotation.y = near ? Math.atan2(p.x - root[0], p.z - root[2]) + Math.PI : Math.sin(t * 0.6) * 0.5;
        glowMesh.position.y = 2.1 + Math.sin(t * 3) * 0.3;
        // telegraphed slam pulse
        slamT -= dt;
        if (near && slamT <= 0) {
          slamT = 3.4;
          game.sound?.("hit");
          game.burst([root[0], root[1] + 0.3, root[2]], ["#ff3b5c", "#ffffff"], 22);
          if (p && Math.hypot(p.x - root[0], p.z - root[2]) < 4.2 && Math.abs(p.y - root[1]) < 2.5 && game.playing) {
            game.player.velocity.y = 10;
            game.say("Shockwave! Jump over it — or onto his head!");
          }
        }
        if (game?.playing && near && time % 3 < dt && !wardenDefeated) {
          const hp = Math.max(0, wardenHp);
          game.say(`⚔ VOID WARDEN · ♥ ${"♥".repeat(hp)}${"♡".repeat(5 - hp)} · stomp his head!`);
        }
      },
      reset() { wardenDefeated = false; wardenHp = 5; lastHit = -9; slamT = 0; },
    };
  },

  // A glowing floating archway you walk through (pure decoration landmark).
  arch(piece, kit) {
    const T = kit.THREE;
    const gold = kit.mesh(kit.part(new T.TorusGeometry(2.6, 0.28, 10, 32, Math.PI), "accent", [0, 0.4, 0]), "glow");
    const left = kit.mesh(kit.box(0.7, 3.2, 0.7, "stone", [-2.6, 1.6, 0]));
    const right = kit.mesh(kit.box(0.7, 3.2, 0.7, "stone", [2.6, 1.6, 0]));
    const gem = kit.mesh(kit.ball(0.45, "accent", [0, 3.4, 0]), "glow");
    return { mesh: kit.group(gold, left, right, gem) };
  },
};

export function onPickup(game) {
  const c = game.collected;
  if (c === 1) touchStreak();
  if (c === 10) game.say("10 orbs — the Meadows are yours!");
  else if (c === 20) game.say("20 orbs — halfway up the Spiral Tower!");
  else if (c === 30) game.say("30 orbs — Portal Peaks ahead!");
  else if (c === 40) game.say("40 orbs — the Sky Temple is near!");
}
export function onCheckpoint(game) { game.say("Checkpoint! The sky remembers you."); }
let finishGuardInstalled = false;
function lockFinish(game, locked) {
  const fin = game?.pieces?.find((q) => q.type === "finish");
  if (!fin) return;
  fin.group.visible = !locked;
  if (!finishGuardInstalled && fin.onTouch) {
    const original = fin.onTouch;
    finishGuardInstalled = true;
    fin.onTouch = (g, piece) => {
      if (!wardenDefeated) { g.say("Sealed by the Void Warden — stomp his head 5×!"); return; }
      original(g, piece);
    };
  }
}
export function onStart(game) {
  wardenDefeated = false; wardenHp = 5; lastWinNewRecord = false;
  const p = touchStreak();
  if (p.streak > 1) game.say(`🔥 ${p.streak}-day streak! Keep it alive.`);
  lockFinish(game, true);
  renderPanels();
}
export function onWin(game) {
  for (let i = 0; i < 5; i++) game.burst([game.player.position.x + (i - 2) * 2, game.player.position.y + 3, game.player.position.z]);
  const p = touchStreak();
  const total = (game.collected || 0) + (p.streak > 1 ? p.streak * 2 : 0);
  const prevBest = p.highScore || 0;
  lastWinNewRecord = total > prevBest;
  p.highScore = Math.max(prevBest, total);
  p.runs = [...(p.runs || []), { s: total, t: `${Math.floor(game.time / 60)}:${Math.floor(game.time % 60)}`, d: dayStr() }].slice(-30);
  saveProfile(p);
  renderPanels();
  game.say(lastWinNewRecord ? `★ New high score: ${total}! ★` : `High score: ${p.highScore} · Edition: ${editionFor(total).name}`);
}
// Called once on load: inject the streak/high-score panels into the start & win screens.
export function saveProgress(game) {
  const p = touchStreak();
  p.highScore = Math.max(p.highScore || 0, game?.score || 0);
  saveProfile(p);
  game?.say?.(`💾 Saved! 🔥 ${p.streak}-day streak · 🏆 ${p.highScore} pts`);
  renderPanels();
  return p;
}
export function setup(game) {
  const slug = "aetheria";
  let p = loadProfile();
  // Migrate the engine's own best time so the first-run totals look consistent.
  renderPanels();
  // Inject DOM slots if the HUD has rendered (it renders before setup in main.js).
  const mount = (selector) => {
    const panels = document.querySelectorAll(selector);
    panels.forEach((panel) => {
      if (!panel.querySelector(".aether-panel-slot")) {
        const slot = document.createElement("div");
        slot.className = "aether-panel-slot";
        panel.appendChild(slot);
      }
    });
  };
  mount("#screen-start");
  mount("#screen-win");
  mount("#screen-pause");
  // Save button on start & win panels (persist streak / high score on demand).
  document.querySelectorAll("#screen-start .panel, #screen-win .panel, #screen-pause .panel").forEach((panel) => {
    if (!panel.querySelector(".aether-save-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "aether-save-btn";
      btn.textContent = "💾 Save progress";
      btn.addEventListener("click", () => saveProgress(game));
      panel.appendChild(btn);
    }
  });
  // Auto-save on page hide / before unload.
  addEventListener("pagehide", () => saveProgress(game));
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveProgress(game); });
  // Offline badge + "Install app" button on the start panel.
  if (!document.getElementById("aether-net")) {
    const net = document.createElement("div");
    net.id = "aether-net"; net.className = "aether-net"; net.setAttribute("aria-live", "polite");
    document.body.appendChild(net);
  }
  const startPanel = document.querySelector("#screen-start .panel");
  if (startPanel && !startPanel.querySelector(".aether-install-btn")) {
    const install = document.createElement("button");
    install.type = "button"; install.className = "aether-install-btn"; install.textContent = "⬇ Install app (offline)";
    install.hidden = !window.__aetherInstallPrompt;
    install.addEventListener("click", async () => {
      const p = window.__aetherInstallPrompt;
      if (!p) { game?.say?.("Open your browser menu → Add to Home Screen"); return; }
      p.prompt();
      try { await p.userChoice; } catch { /* dismissed */ }
      window.__aetherInstallPrompt = null; install.hidden = true;
    });
    document.addEventListener("aether-installable", () => { install.hidden = false; });
    startPanel.appendChild(install);
  }
  addEventListener("load", () => {
    const net = document.getElementById("aether-net");
    if (net) net.textContent = navigator.onLine ? "" : "⚡ Offline — still playable";
  });
  renderPanels();
}
export { touchStreak as _touchStreakForTest, editionFor as _editionForTest };

// Optional rules. Uncomment and edit; each one is called by the game at the right moment.
// export function onStart(game) { game.say("Go!"); }
// export function onUpdate(game, dt) { if (game.time > 30) game.config.player.speed = 9; }
// export function onPickup(game, piece) { if (game.collected === 5) game.say("Halfway there"); }
// export function onCheckpoint(game, piece) {}
// export function onDie(game) {}
// export function onWin(game) {}
