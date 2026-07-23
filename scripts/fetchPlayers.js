require('dotenv').config();
const { writeFileSync, mkdirSync } = require('fs');
const path = require('path');

const API_KEY = process.env.API_FOOTBALL_KEY;
if (!API_KEY) {
  console.error('Error: API_FOOTBALL_KEY is not set in your .env file.');
  process.exit(1);
}

const BASE_URL = 'https://v3.football.api-sports.io';
const SEASON = 2023;
const PREMIER_LEAGUE_ID = 39;

// Top Premier League club IDs
const TEAMS = [
  { id: 50,  name: 'Manchester City' },
  { id: 33,  name: 'Manchester United' },
  { id: 40,  name: 'Liverpool' },
  { id: 42,  name: 'Arsenal' },
  { id: 49,  name: 'Chelsea' },
  { id: 47,  name: 'Tottenham' },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchTeamPlayers(teamId, teamName) {
  const url = `${BASE_URL}/players?team=${teamId}&season=${SEASON}`;
  const res = await fetch(url, {
    headers: { 'x-apisports-key': API_KEY },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching players for ${teamName}: ${res.statusText}`);
  }

  const json = await res.json();

  if (json.errors && Object.keys(json.errors).length > 0) {
    throw new Error(`API error for ${teamName}: ${JSON.stringify(json.errors)}`);
  }

  return json.response ?? [];
}

function extractPlayer(entry) {
  const { player, statistics } = entry;

  if (!statistics || statistics.length === 0) return null;

  // Only keep players with Premier League (id=39) statistics
  const plStats = statistics.find((s) => s.league && s.league.id === PREMIER_LEAGUE_ID);
  if (!plStats) return null;

  // Skip players without a rating (incomplete season data)
  const rating = plStats.games && plStats.games.rating
    ? parseFloat(plStats.games.rating)
    : null;
  if (!rating) return null;

  return {
    name: player.name,
    photo: player.photo,
    position: (plStats.games && plStats.games.position) || null,
    age: player.age,
    citizenship: player.nationality,
    height: player.height
      ? parseInt(player.height.replace(/\D/g, ''), 10) || null
      : null,
    club: (plStats.team && plStats.team.name) || null,
    rating,
  };
}

async function main() {
  const outputDir = path.join(__dirname, '..', 'src', 'data');
  mkdirSync(outputDir, { recursive: true });

  const allPlayers = [];

  for (const { id, name } of TEAMS) {
    console.log(`Fetching players for ${name} (team ${id}, season ${SEASON})…`);
    try {
      const entries = await fetchTeamPlayers(id, name);
      const extracted = entries.map(extractPlayer).filter(Boolean);
      console.log(`  → ${entries.length} returned, ${extracted.length} with PL ratings`);
      allPlayers.push(...extracted);
    } catch (err) {
      console.error(`  ✗ Failed for ${name}: ${err.message}`);
    }
    await delay(500);
  }

  console.log(`\nTotal players fetched (with duplicates): ${allPlayers.length}`);

  // Deduplicate by player name, keeping first occurrence
  const seen = new Set();
  const unique = allPlayers.filter(({ name }) => {
    if (seen.has(name)) return false;
    seen.add(name);
    return true;
  });

  console.log(`After removing duplicates: ${unique.length} players`);

  const outputPath = path.join(outputDir, 'players.json');
  writeFileSync(outputPath, JSON.stringify(unique, null, 2), 'utf8');
  console.log(`\n✓ Saved ${unique.length} players to src/data/players.json`);
}

main().catch((err) => {
  console.error(`\nFatal error: ${err.message}`);
  process.exit(1);
});
