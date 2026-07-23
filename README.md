# Premier League Player Dashboard

## Live Demo

https://premier-league-player-dashboard.vercel.app

A React dashboard built while learning the IBM Carbon Design System and the API-Football API.

Pulls Premier League player data for the 2023 season and displays it with a player browser and an interactive formation visualizer.

![Carbon Design System](https://img.shields.io/badge/IBM%20Carbon-Design%20System-0f62fe)
![React](https://img.shields.io/badge/React-18-61dafb)

---

## What it does

**Player Browser** — select any player from a dropdown to see their photo, stats (position, age, nationality, club, form rating), and a plain-English summary generated from the dataset.

**Team Formation** — click "Generate Random Team" to pick 11 players at random and display them on a regulation-proportion football pitch in a 4-4-2 formation.

---

## Tech used

- [React 18](https://react.dev/)
- [IBM Carbon Design System](https://carbondesignsystem.com/) — UI components and dark header shell
- [API-Football](https://www.api-football.com/) — player and statistics data (free tier, 2023 season)
- Node.js built-in `fetch` for the data fetch script
- `dotenv` for API key management
- SVG for the pitch markings

---

## Running locally

### 1. Get an API key

Sign up for a free account at [api-football.com](https://www.api-football.com/) and copy your key.

### 2. Set up your environment

```bash
cp .env.example .env
```

Edit `.env` and replace `your_api_key_here` with your real key.

### 3. Fetch player data

```bash
node scripts/fetchPlayers.js
```

This downloads 2023 Premier League player data from 6 top clubs and saves it to `src/data/players.json`.

### 4. Start the app

```bash
yarn start:dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
src/
  components/
    FormationBoard/   # SVG football pitch + player pins
    PlayerCard/       # Stat tile for a selected player
    PlayerSelect/     # Carbon dropdown listing all players
    PlayerSummary/    # Plain-English summary from dataset fields
  data/
    players.json      # Pre-fetched player data (committed)
  utils/
    teamGenerator.js  # Fisher-Yates shuffle, picks 11 random players
scripts/
  fetchPlayers.js     # One-off Node script — fetches and saves player data
server/
  server.js           # Static file server for production build
```

---

## Notes

- The free API-Football plan returns 20 players per page. The fetch script queries 6 teams and deduplicates by name.
- `.env` is gitignored. Never commit your API key.
- The deployed app reads from the committed `players.json` — it makes no API calls at runtime.
