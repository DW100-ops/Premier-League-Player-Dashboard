import React, { useState } from 'react';
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  SkipToContent,
  Theme,
  Button,
} from '@carbon/react';
import players from './data/players.json';
import PlayerSelect from './components/PlayerSelect/PlayerSelect';
import PlayerCard from './components/PlayerCard/PlayerCard';
import PlayerSummary from './components/PlayerSummary/PlayerSummary';
import FormationBoard from './components/FormationBoard/FormationBoard';
import { generateRandomTeam } from './utils/teamGenerator';
import './App.scss';

const PAGES = { BROWSER: 'browser', FORMATION: 'formation' };

function App() {
  const [page, setPage]               = useState(PAGES.BROWSER);
  const [selectedName, setSelectedName] = useState('');
  const [teamPlayers, setTeamPlayers]   = useState([]);

  const selectedPlayer = players.find((p) => p.name === selectedName) || null;

  function handleGenerateTeam() {
    setTeamPlayers(generateRandomTeam(players));
  }

  return (
    <Theme theme="g100">
      <SkipToContent />

      {/* ── Fixed top navigation bar ── */}
      <Header aria-label="Player Dashboard">
        <HeaderName prefix="⚽">Player Dashboard</HeaderName>
        <HeaderNavigation aria-label="Main pages">
          <HeaderMenuItem
            isCurrentPage={page === PAGES.BROWSER}
            onClick={() => setPage(PAGES.BROWSER)}
          >
            Player Browser
          </HeaderMenuItem>
          <HeaderMenuItem
            isCurrentPage={page === PAGES.FORMATION}
            onClick={() => setPage(PAGES.FORMATION)}
          >
            Team Formation
          </HeaderMenuItem>
        </HeaderNavigation>
      </Header>

      {/* ── Page content (offset for the fixed header) ── */}
      <main className="app-main" id="main-content">

        {/* ── Player Browser page ── */}
        {page === PAGES.BROWSER && (
          <div className="app-page app-page--browser">
            <PlayerSelect
              players={players}
              selectedName={selectedName}
              onChange={setSelectedName}
            />
            <PlayerCard player={selectedPlayer} />
            <PlayerSummary player={selectedPlayer} />
          </div>
        )}

        {/* ── Team Formation page ── */}
        {page === PAGES.FORMATION && (
          <div className="app-page app-page--formation">
            <h2 className="app-page__heading">Team Formation Visualizer</h2>
            <Button kind="primary" onClick={handleGenerateTeam}>
              Generate Random Team
            </Button>
            <div className="app-page__board">
              <FormationBoard players={teamPlayers} />
            </div>
          </div>
        )}

      </main>
    </Theme>
  );
}

export default App;
