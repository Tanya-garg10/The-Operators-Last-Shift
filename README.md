# The Operator's Last Shift — The Last Transmission

> **"Static, distance, and one signal that still remembers the way back."**

An immersive haunted radio station 404 experience where visitors tune into a forgotten frequency, uncover the operator's final transmission, and discover their way back home. Built for the **haX.baby 404 Hackathon — Transmission #002**.

---

## Project Story

A radio operator vanished during Station 04-A's final late-night broadcast. The archives were pulled offline, the tower went dark, and the station's directory routes disappeared. Yet whenever a visitor follows a dead or nonexistent link on the site, they stumble into the control room where the receiver is still powered on emergency cells—drifting at `39.8 MHz` and waiting for someone to tune it back to `40.4 MHz`.

---

## Hackathon Details

- **Event:** haX.baby 404 Hackathon — Transmission #002
- **Station ID:** `04-A`
- **Target Carrier:** `40.4 MHz`
- **Design Direction:** Abandoned analog broadcast console (`#12090c` blackout cabinet, `#241619` muted panel, `#f1e6d6` station lettering, `#ff5c61` recording ink, `#9dff7a` tuning phosphor)

---

## Features

- **Genuine HTTP 404 Routing:** Nonexistent single-segment (`/nope`) and nested (`/deep/missing/route`) URLs return an actual HTTP `404` status code directly from the server, while `/` and all static assets return HTTP `200`.
- **Interactive Vintage Analog Radio Receiver:** Built entirely with HTML, CSS, Canvas, and inline SVG—featuring a large illuminated frequency glass dial, fine `0.05 MHz` scale ticks, knurled rotary tuning knob, accessible `±0.1 MHz` buttons, keyboard arrow support, CRT carrier oscilloscope, analog VU strength meter, and magnetic tape deck reels.
- **Typewriter Signal Recovery & Accessible Transcript:** Tuning from `39.8 MHz` to `40.4 MHz` locks the carrier, switches the status to `SIGNAL RECOVERED`, and reveals the operator's final broadcast via a cinematic typewriter effect with replay and reset controls, plus an immediate `Read Transcript` option.
- **Secret Archive Discovery (`Archive 0404`):** Clicking the interactive `REC` recording indicator three times—or pressing the hidden `S` keyboard shortcut—reveals an uncatalogued red-ink tape log without blocking the primary recovery route.
- **Frozen Station Clock, Transmission Log & Escape Route:** Features a station clock frozen at `03:17 AM`, broadcast counter, red `PAGE LOST` stamp, live transmission log showing the missing pathname/station ID/frequency/recovery status, and permanent `<a href="/">RETURN HOME</a>` links.
- **Silent-by-Default Web Audio:** Audio starts muted (`Audio: Muted`). Only when explicitly enabled by the user does a subtle Web Audio API synthesizer generate soft static and a gentle `40.4 MHz` carrier tone.
- **Atmospheric Details & Reduced Motion:** Includes subtle scanlines, inline film grain, lightweight dust particles, off-frequency interference, and full `prefers-reduced-motion` compatibility from `360px` mobile to `1440px` desktop.

---

## Screenshots

- **Control Room (404 Searching State — 39.8 MHz):** Receiver cabinet on `#12090c` blackout backdrop with noisy oscilloscope trace and unstable status indicator.
- **Signal Recovered State (40.4 MHz):** Phosphor-lit dial lock, coherent sine waveform, active tape reels, and revealed final transmission buffer.
- **Station 04-A Homepage (`/`):** Active HTTP 200 landing view with links to test missing routes.

*(Add captured deployment screenshots to `docs/screenshots/` before final submission if desired.)*

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 + custom analog instrument CSS (`src/styles/radio.css`)
- **Icons:** `lucide-react`
- **Server / HTTP 404 Delivery:** Express (`server.ts`) + Vercel static `404.html` fallback (`vercel.json`)

---

## Local Installation & Commands

```bash
# Install dependencies
npm install

# Run local development server (port 3000 with genuine HTTP 404s)
npm run dev

# Type-check
npm run lint

# Build production bundle (generates dist/index.html and dist/404.html)
npm run build

# Run production server locally
npm start
```

---

## Genuine HTTP 404 Routing Explanation

Most single-page Vite apps configure a catch-all rewrite that serves `index.html` with `HTTP 200` for every URL—meaning missing pages return "soft 404s".

This project prevents soft 404s in **both** runtime modes:

1. **Node / Express Server (`server.ts`):**
   - `GET /` serves `index.html` with **HTTP 200**.
   - Static files (`/assets/*`, `/favicon.svg`) serve with **HTTP 200** (and missing asset files return plain **HTTP 404**).
   - Any unregistered document route (`/nope`, `/deep/missing/route`, `/broadcast/last-shift`) serves the custom 404 HTML document with **`res.status(404)`** on direct load and reload.
2. **Vercel Static Edge (`vercel.json` + `vite.config.ts`):**
   - `vite.config.ts` copies `dist/index.html` into `dist/404.html` at build time with a dedicated 404 title.
   - `vercel.json` intentionally omits any SPA `rewrites` catch-all to `/index.html`, so Vercel's edge network serves `/` with **HTTP 200** and automatically serves `dist/404.html` with **HTTP 404** for any missing single or nested path.

---

## Deployment Instructions

### Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Keep the build command (`npm run build`) and output directory (`dist`) from `vercel.json`.
4. Deploy—no extra environment variables are required.

### Deploying as a Node Service (Cloud Run / Render / Fly.io)

1. Run `npm install && npm run build`.
2. Start the server with `npm start` (`NODE_ENV=production node server.ts`).
3. Ensure `PORT` is exposed (defaults to `3000`).

---

## Testing Instructions

Verify HTTP status codes directly after starting the production server or deploying:

```bash
curl -I http://localhost:3000/
curl -I http://localhost:3000/nope
curl -I http://localhost:3000/deep/missing/route
```

Expected status codes:
- `/` → `HTTP/1.1 200 OK`
- `/nope` → `HTTP/1.1 404 Not Found`
- `/deep/missing/route` → `HTTP/1.1 404 Not Found`

Also verify in browser DevTools:
- Network → Doc tab shows `200` on `/` and `404` on missing URLs (and `200` on JS/CSS/SVG assets).
- Keyboard-only navigation (`Tab`, `ArrowLeft`/`ArrowRight` on dial, `Enter` on buttons and `Return to Station`).
- Responsive layout at `360px` and `1440px` with zero horizontal overflow.

---

## AI Tools Disclosure

This application was developed using Google AI Studio Build for scaffolding, component implementation, styling, and HTTP 404 server configuration.

## Third-Party Asset Credits

- **Fonts:** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), and [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Google Fonts.
- **Icons:** [Lucide Icons](https://lucide.dev/) (`lucide-react`).
- **Audio & Visuals:** All radio dial geometry, VU meters, oscilloscope traces, favicon SVG, and Web Audio API synthesis are procedurally rendered in-browser with no external media assets.
