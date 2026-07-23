/**
 * @typedef {Object} Player
 * @property {string}  name        - Player's display name
 * @property {string}  [photo]     - URL of the player's photo
 * @property {string}  [position]  - e.g. "Defender", "Midfielder", "Attacker", "Goalkeeper"
 * @property {number}  [age]
 * @property {string}  [citizenship]
 * @property {string}  [club]
 * @property {number}  [rating]
 */

/**
 * Randomly shuffles an array using the Fisher-Yates algorithm.
 *
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Returns 11 randomly selected players from the provided list.
 * No position filtering is applied — selection is purely random.
 *
 * @param {Player[]} allPlayers - The full pool of available players
 * @returns {Player[]} An array of exactly 11 players (or fewer if the pool is smaller)
 */
function generateRandomTeam(allPlayers) {
  return shuffle(allPlayers).slice(0, 11);
}

export { generateRandomTeam };
