import React from 'react';
import { Tile } from '@carbon/react';
import './_player-card.scss';

const STATS = [
  { label: 'Position',    key: 'position'    },
  { label: 'Age',         key: 'age'         },
  { label: 'Nationality', key: 'citizenship' },
  { label: 'Club',        key: 'club'        },
];

function formatRating(rating) {
  return rating != null ? `${rating.toFixed(1)} / 10` : '—';
}

function PlayerCard({ player }) {
  if (!player) return null;

  return (
    <Tile className="player-card">
      {player.photo && (
        <div className="player-card__photo-wrap">
          <img
            className="player-card__photo"
            src={player.photo}
            alt={player.name}
          />
        </div>
      )}

      <h2 className="player-card__name">{player.name}</h2>

      <dl className="player-card__stats">
        {STATS.map(({ label, key }) => (
          <div key={key} className="player-card__stat-row">
            <dt className="player-card__label">{label}</dt>
            <dd className="player-card__value">{player[key] ?? '—'}</dd>
          </div>
        ))}
        <div className="player-card__stat-row">
          <dt className="player-card__label">Form rating</dt>
          <dd className="player-card__value">{formatRating(player.rating)}</dd>
        </div>
      </dl>
    </Tile>
  );
}

export default PlayerCard;
