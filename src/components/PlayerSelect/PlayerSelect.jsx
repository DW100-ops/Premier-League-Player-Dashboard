import React from 'react';
import { Select, SelectItem } from '@carbon/react';

function PlayerSelect({ players, selectedName, onChange }) {
  return (
    <Select
      id="player-select"
      labelText="Choose a player"
      value={selectedName}
      onChange={(e) => onChange(e.target.value)}
    >
      <SelectItem value="" text="Select a player..." />
      {players.map((player) => (
        <SelectItem
          key={player.name}
          value={player.name}
          text={`${player.name} — ${player.club}`}
        />
      ))}
    </Select>
  );
}

export default PlayerSelect;
