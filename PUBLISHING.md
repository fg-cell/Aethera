# Publishing AETHERIA to abdulinspace.com

The game is a static site. Everything lives in `public/` — no build step, no server code, works offline after first load.

**Live now:** **https://abdulinspace.vercel.app** (Vercel)

## Deploying to Vercel (current setup)
1. Vercel → **Add New… → Project** → import `fg-cell/Aethera`.
2. Framework preset: **Other**. Root directory: `./`. Build command: **empty**. Output directory: **`public`**.
3. Deploy — every push to `main` now auto-deploys to `abdulinspace.vercel.app`.
4. Custom domain (optional): Project → **Settings → Domains → Add** `abdulinspace.com` and `www.abdulinspace.com`, then point DNS at Vercel as shown.
5. HTTPS is automatic on Vercel, so the offline service worker works out of the box.

The sections below cover other hosts (Cloudflare, Netlify, Nginx) and the custom domain setup.

## Files to deploy
Upload the contents of `public/` to your host's web root (the folder that serves `abdulinspace.com`):
- `index.html`, `main.js`, `styles.css`, `theme.css`, `manifest.webmanifest`, `sw.js`
- `engine/`, `game/`, `vendor/` (three.js is bundled locally — no CDN needed)

**Offline:** `sw.js` precaches every file on first visit, so after one load the game runs with no network (and is installable via "Add to Home Screen"). When you ship an update, bump `VERSION` in `sw.js` (e.g. `aetheria-v4`) so phones pick up the new files. Service workers need HTTPS (or localhost) — Cloudflare/Netlify/certbot all provide that automatically.

Already configured for the domain:
- Title / OpenGraph: `AETHERIA — abdulinspace.com`
- PWA manifest (`manifest.webmanifest`) so phones can "Add to Home Screen"
- `wrangler.jsonc` (Cloudflare Pages/Workers static assets from `./public`)
- `freecode.jsonc` — turnstile/worker runtime already set for this template

## Option A — Freecode / Cloudflare (recommended, zero config)
1. Push/deploy this project (the `wrangler.jsonc` in the root already points at `./public`).
2. In your Cloudflare dashboard for `abdulinspace.com`, add a **Custom Domain → `www` + apex** redirect if you want both.
3. Add DNS:
   - `A  @  <your worker/pages IP>` or use the dashboard's "Add custom domain" flow (it creates the record for you).
4. Enable **HTTPS (Always Use HTTPS)** and **Brotli** in SSL/Edge settings.
5. Optional: set cache rules — `/*.html` no-cache, `/vendor/*` and `/*.js|css` long-cache.

## Option B — Any static host (Netlify, Vercel, GitHub Pages, cPanel, Nginx)
1. Set the publish directory to `public/`.
2. Point `abdulinspace.com` DNS at the host (A/AAAA or CNAME per host docs).
3. SPA fallback is **not** needed (single page), but make sure `index.html` is the default document.
4. Headers (already suitable defaults, add if your host supports them):
   ```
   Cache-Control: public, max-age=31536000, immutable   # for /vendor/*, *.js, *.css
   X-Content-Type-Options: nosniff
   Referrer-Policy: strict-origin-when-cross-origin
   ```
   Note: do **not** cache `index.html` aggressively, or players won't get updates.

## Option C — Nginx on a VPS
```nginx
server {
  listen 80; server_name abdulinspace.com www.abdulinspace.com;
  root /var/www/abdulinspace.com/public;
  index index.html;
  location / { try_files $uri $uri/ =404; }
  location ~* \.(js|css|webmanifest)$ { expires 30d; add_header Cache-Control "public, immutable"; }
  location = /index.html { add_header Cache-Control "no-cache"; }
}
```
Then `certbot --nginx -d abdulinspace.com -d www.abdulinspace.com` for HTTPS.

## Phone compatibility checklist (already done)
- Virtual joystick + big jump button on touch devices (`pointer: coarse`)
- `viewport-fit=cover`, safe-area insets, no pinch-zoom hijacking gameplay, no pull-to-refresh
- Portrait FOV widening + lower pixel-ratio/shadow caps on phones for smooth FPS
- Installable PWA manifest + theme color; works in landscape or portrait (hint shown in portrait)
- All progress (streak, high score, local leaderboard, edition rank) is stored **per-device** in `localStorage` under `abdulinspace.profile.v1` — see note below

## About streaks / high scores / leaderboard
- **Streak**: playing (collecting your first orb) once per calendar day grows the streak; missing a day resets it to 1. `bestStreak` is tracked too.
- **High score**: total = orbs collected + `streak × 2` bonus, saved on win. Reaching the Sky Temple (after defeating the Void Warden) ends a run.
- **Editions**: New Explorer → Skywalker (10) → Orb Hunter (25) → Warden-Slayer (40) → Void-Born Legend (60).
- **Leaderboard**: a *local* top-5 board on this device (no account / no server needed). A global board would need a tiny backend (e.g. Cloudflare D1/Worker) — say the word and I'll wire one up.
