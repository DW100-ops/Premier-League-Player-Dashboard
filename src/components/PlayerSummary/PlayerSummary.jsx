import React from 'react';
import { Tile } from '@carbon/react';
import './_player-summary.scss';

function formDescription(rating) {
  if (rating == null) return null;
  if (rating >= 8.0) return 'in strong form';
  if (rating >= 6.0) return 'showing consistent form';
  return 'building form';
}

function buildSummary(player) {
  const { name, position, age, citizenship, club, rating } = player;
  const parts = [];

  // Opening sentence — name + position + club
  if (position && club) {
    parts.push(`${name} is a ${position.toLowerCase()} currently playing for ${club}.`);
  } else if (position) {
    parts.push(`${name} is a ${position.toLowerCase()}.`);
  } else if (club) {
    parts.push(`${name} currently plays for ${club}.`);
  } else {
    parts.push(`${name} is a professional footballer.`);
  }

  // Age + nationality
  if (age && citizenship) {
    parts.push(`They are ${age} years old and represent ${citizenship}.`);
  } else if (age) {
    parts.push(`They are ${age} years old.`);
  } else if (citizenship) {
    parts.push(`They represent ${citizenship}.`);
  }

  // Form rating
  const form = formDescription(rating);
  if (form) {
    parts.push(`Based on their 2023 Premier League statistics, they are ${form}.`);
  }

  parts.push('This profile is based on the available dataset only.');

  return parts.join(' ');
}

function PlayerSummary({ player }) {
  if (!player) return null;

  const summary = buildSummary(player);

  return (
    <Tile className="player-summary">
      <h3 className="player-summary__heading">Player Summary</h3>
      <p className="player-summary__text">{summary}</p>
      <p className="player-summary__source">
        This summary is based only on the loaded dataset.
      </p>
    </Tile>
  );
}

export default PlayerSummary;
