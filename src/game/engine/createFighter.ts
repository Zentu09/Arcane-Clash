import { AFFINITIES } from "../data/affinities";
import { WEAPONS } from "../data/weapons";
import type { Fighter, Personality, Side } from "../types";
import { pickRandom } from "./pickRandom";

const NAMES = ["Kael", "Lyra", "Orin", "Vesper", "Nyx", "Sora", "Thorne", "Iris", "Riven", "Mika"];
const PERSONALITIES: Personality[] = ["aggressive", "tactical", "defensive", "unpredictable"];

export function createFighter(side: Side, rng: () => number): Fighter {
  // Stats trade off against each other so both fighters have the same budget.
  const edge = Math.floor(rng() * 5) - 2; // -2..2
  return {
    side,
    name: pickRandom(NAMES, rng),
    affinityId: pickRandom(AFFINITIES, rng).id,
    weaponId: pickRandom(WEAPONS, rng).id,
    personality: pickRandom(PERSONALITIES, rng),
    hp: 100, mana: 100,
    speed: 10 + edge, defense: 10 - edge,
    attack: 10 + edge, control: 10 - edge,
    cooldowns: [0, 0, 0, 0],
    statuses: [],
  };
}
