# Briefcase — Standalone OSINT & Global Intelligence Terminal

A focused, local-first standalone extraction of **Briefcase** from [Credenza](https://github.com/dkokoska/credenza).

## Features
- **Command Map:** Interactive Leaflet tactical map with conflict incidents, strategic sites, tactical overlays, military air tracks, GPS jamming zones, physical hazards, and a timeline scrubber.
- **Situation Desk & Dossiers:** Daily global briefs, convergence alerts, escalation watch rules, and persistent investigation dossiers.
- **Active Theaters & Homeland Watch:** Theater-level SitReps, Polymarket/prediction odds, federal directives, and local safety watch.
- **OSINT Wire & Video Briefings:** Curated RSS feeds with local fallback support and AI video summaries.
- **Whisper Agent & Scoped Metis:** Tool-grounded OSINT analyst plus scoped Metis assistant (memory, reminders/tasks, web search/scrape, Gmail/Telegram comms).

## Quick Start (Local)
```bash
./start-briefcase.sh
```
Open `http://127.0.0.1:8086`.

## Quick Start (Docker)
```bash
cp .env.example .env
docker compose up -d --build
```
