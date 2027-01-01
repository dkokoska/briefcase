<div align="center">
  <img src="frontend/public/briefcase-icon-192.png" width="84" height="84" alt="Briefcase Tactical Globe logo" />
  <h1>Briefcase — OSINT &amp; Global Intelligence Terminal</h1>
  <p><strong>Local-first tactical Command Map, multi-stream convergence radar, persistent investigation dossiers, Active Theater SitReps, Homeland Watch, and Mnemosyne v2.5 local or cloud AI briefings.</strong></p>

  <p>
    <a href="https://github.com/dkokoska/briefcase/actions/workflows/ci.yml"><img src="https://github.com/dkokoska/briefcase/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="https://dkokoska.github.io/briefcase/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-be123c?logo=githubpages&logoColor=white" alt="Live Demo" /></a>
    <a href="https://github.com/dkokoska/briefcase/pkgs/container/briefcase"><img src="https://img.shields.io/badge/GHCR-ghcr.io%2Fdkokoska%2Fbriefcase-e11d48?logo=docker&logoColor=white" alt="GHCR Docker Image" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-9f1239" alt="MIT License" /></a>
  </p>

  <p>
    <a href="https://dkokoska.github.io/briefcase/"><strong>Launch Live Browser Demo</strong></a> ·
    <a href="#screenshots">Screenshots</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#features">Features</a> ·
    <a href="#data-sources--feeds">Data Sources</a> ·
    <a href="#configuration--data">Configuration &amp; Data</a>
  </p>
</div>

![Briefcase — Command Map & Global OSINT Terminal](docs/screenshots/01-briefcase-map.png)

---

## Features

| Area | What Briefcase Includes |
| --- | --- |
| **Command Map &amp; Timeline Scrubber** | Interactive Leaflet dark tactical map with conflict incidents, strategic chokepoints &amp; corridors, ADS-B military air tracks, GPS jamming zones, seismic/wildfire hazards, and a time-window scrubber |
| **Situation Desk &amp; Convergence Radar** | Daily global posture briefs with intraday delta check-ins, z-score multi-stream convergence alerts across RSS, telemetry, and military air activity, plus keyword escalation watch rules |
| **Investigation Dossiers** | Persistent case files where you pin articles, telemetry anomalies, and analyst notes — synthesize briefs on demand and export as **Markdown (`.md`)** or **Print / Save PDF** |
| **Active Theaters &amp; Prediction Odds** | Theater-level SitReps with **`.md` / PDF export**, 7D event volume timelines, category breakdowns, **Polymarket** &amp; **Kalshi** odds, and custom watch theaters with GDELT query tuning |
| **Homeland Watch &amp; Local Safety** | Ground-Truth vs. Social Chatter corroboration, FEMA disaster declarations, DHS NTAS bulletins, CISA ICS advisories, Federal Directives dossier analysis, and ZIP/state-scoped NWS active alerts |
| **OSINT Wire &amp; Video Briefings** | Curated RSS feeds with **OPML import/export** and local fallback support, corroborated event cluster briefs, and YouTube Atom video feeds with on-demand AI executive summaries |
| **Threat Cross-Check Calibration** | Four-pillar calibration comparing OSINT media intensity, prediction market odds, macro proxy spreads, and hard physical telemetry (State Dept, ReliefWeb, GDACS, CISA KEV, IODA) |
| **Whisper Agent &amp; Scoped Metis** | Tool-grounded OSINT analyst plus scoped **Metis** (**Mnemosyne v2.5** — dedicated `metis.db`, bi-temporal memory, Zettelkasten knowledge graph, 4-stage sleep consolidation, Desk Pad Markdown, unified tool routing, reminders/tasks, web search &amp; scrape, optional Gmail/Telegram comms) |
| **Dark-Native Terminal UX** | **15 dark themes**, surface zoom scaling, **`/` or `Ctrl+J`** Quick Jump, `g m/d/c/t/h/n/v/w/s` chords, **`?`** Shortcuts sheet, installable PWA with service worker, and optional **`BRIEFCASE_ACCESS_TOKEN`** gate |

---

## Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Situation Desk &amp; Convergence Radar</strong><br/>
      <sub>Daily global intelligence brief, intraday delta check-ins, multi-stream z-score convergence alerts &amp; watch rules</sub><br/><br/>
      <img src="docs/screenshots/02-briefcase-desk.png" alt="Briefcase Situation Desk and Convergence Radar" />
    </td>
    <td width="50%" valign="top">
      <strong>Investigation Dossiers</strong><br/>
      <sub>Persistent case vaults pinning articles, telemetry anomalies &amp; analyst notes with on-demand AI case synthesis</sub><br/><br/>
      <img src="docs/screenshots/03-briefcase-dossiers.png" alt="Briefcase Investigation Dossiers" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Active Theaters &amp; SitReps</strong><br/>
      <sub>Theater escalation scoring, 7D volume timelines, Polymarket/Kalshi odds &amp; structured theater SitReps</sub><br/><br/>
      <img src="docs/screenshots/04-briefcase-theaters.png" alt="Briefcase Active Theaters and SitReps" />
    </td>
    <td width="50%" valign="top">
      <strong>Homeland Watch &amp; Local Safety</strong><br/>
      <sub>Ground-truth vs. chatter calibration, FEMA/NTAS/CISA ICS feeds, federal directives &amp; NWS local safety alerts</sub><br/><br/>
      <img src="docs/screenshots/05-briefcase-homeland.png" alt="Briefcase Homeland Watch and Local Safety" />
    </td>
  </tr>
</table>

---

## Quick Start

### 1. Try the Live Site & Browser Demo (Zero Install)
Open **[https://intelbriefs.com](https://intelbriefs.com)** (live public OSINT snapshot + browser terminal at `/demo/`) or the GitHub Pages mirror **[https://dkokoska.github.io/briefcase/](https://dkokoska.github.io/briefcase/)** — runs entirely in your browser with state stored in `localStorage`.

### 2. Docker (One Command)
```bash
# Run the prebuilt image (no local build required)
docker run -d --name briefcase -p 8086:8086 -v briefcase_data:/data ghcr.io/dkokoska/briefcase:latest

# Or build locally with Docker Compose
cp .env.example .env  # optional
docker compose up -d --build
```
Open `http://127.0.0.1:8086`. Your SQLite database (`briefcase.db`) persists in `/data`.

### 3. macOS / Linux
```bash
./start-briefcase.sh
```
Auto-creates `backend/.venv`, installs dependencies, builds the frontend if needed, and serves on `http://127.0.0.1:8086`.

### 4. Windows / Manual
```powershell
.\start-briefcase.ps1
# or manage lifecycle: .\manage.ps1 start|stop|restart|rebuild|status|logs|dev
```
Or run manually:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
$env:BRIEFCASE_STANDALONE="1"
$env:CREDENZA_APP_SCOPE="briefcase"
uvicorn app.main:app --host 0.0.0.0 --port 8086
```
```powershell
cd frontend
npm ci
npm run build
# or dev server on :5175 proxying /api -> :8086
npm run dev
```

---

## Data Sources &amp; Feeds

### Built-In (Zero API Keys Required)

| Domain | Sources |
| --- | --- |
| **Conflict &amp; Event Mapping** | **GDELT Project** (`GEO 2.0` &amp; `DOC 2.0` APIs) — global event geocoding, volume timelines &amp; tone tracking |
| **Air Tracks &amp; GNSS Jamming** | **ADS-B.lol** (`/v2/mil`) — military aircraft patrol/tanker/recon tracks &amp; NACp GPS degradation clusters |
| **Physical &amp; Space Hazards** | **USGS Earthquakes** (`M4.5+` GeoJSON), **NASA EONET** (wildfires, volcanoes, storms), **NOAA SWPC** (planetary Kp index &amp; alerts) |
| **Outages &amp; Official Advisories** | **IODA** (Georgia Tech internet outages), **U.S. State Dept** (Travel Advisories RSS), **ReliefWeb**, **GDACS**, **CISA** (KEV catalog &amp; ICS advisories) |
| **Homeland &amp; Federal Filings** | **FEMA** OpenFEMA disaster declarations, **DHS NTAS** XML feed, **Federal Register API**, **NWS Active Alerts** (`api.weather.gov`) |
| **Prediction Markets &amp; Media** | **Polymarket** &amp; **Kalshi** event odds, curated RSS wires, and **YouTube** Atom feeds &amp; transcripts |

### Optional Enhancements

- **Local AI (Free):** Ollama / `llama-server` (strict local privacy mode for triage, briefs &amp; Whisper Agent)
- **`GEMINI_API_KEY`:** Cloud Gemini briefs, video summaries, dossier synthesis, and Metis Live Voice
- **`FIRECRAWL_API_KEY`:** JS-rendered web extraction for deeper source reading
- **ACLED Account:** Optional regional conflict event density overlay (configured inside System Settings)
- **`ATLAS_SCRAPER_URL`:** Optional local headless-browser fallback scraper for RSS/web pages behind bot walls

> *Note: All external feeds are cached locally in SQLite to stay polite to public endpoints. Availability depends on upstream providers.*

---

## Configuration &amp; Data

All data stays strictly on your machine:
- **`briefcase.db`** — System Settings (AI model preferences, dark theme, optional API keys, scheduler intervals), custom theaters, RSS feeds, watch rules, investigation dossiers, and cached briefs.
- **`metis.db`** — dedicated **Mnemosyne v2.5** memory store (episodes, Zettelkasten notes/links, Desk Pad notes, debates &amp; rituals).
- **`BRIEFCASE_DATA_DIR`** — optional env var to store all SQLite files in a dedicated directory (used by Docker at `/data`).
- **`BRIEFCASE_ACCESS_TOKEN`** — optional env var to lock `/api/*` behind a Bearer token / HTTP-only session cookie prompt when hosting on a VPS or reverse proxy.

Copy `.env.example` to `.env` if you prefer setting optional keys via environment variables instead of the **System Settings** UI. Every API key is optional — Briefcase works out of the box with zero cloud keys.

---

## Architecture &amp; Testing

```text
backend/
  app/briefcase_main.py  # Standalone FastAPI entrypoint (serves built SPA + API)
  app/apps/sitroom/      # Command Map, convergence, dossiers, theaters, homeland, telemetry
  app/core/              # SQLite settings, scheduler, local/cloud LLM router, Metis & Whisper
  tests/                 # Isolated pytest suite (zero live network calls)
frontend/
  src/BriefcaseStandaloneApp.tsx  # Standalone shell, sidebar, mobile bottom nav & settings
  src/apps/sitroom/               # Leaflet Command Map, Desk, Dossiers, Theaters, Homeland, OSINT
  src/demo/                       # Static browser demo router for GitHub Pages
```

```bash
cd backend && python -m pytest -v
cd frontend && npm run build && npm run build:demo
```

---

## Disclaimer

Briefcase is an open-source personal OSINT research and situational-awareness tool built solely on public feeds. Automated classifications, escalation scores, and AI-generated briefs may contain inaccuracies or lag real-world events — always verify against primary sources.
