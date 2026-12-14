import { BATTLEFIELDS } from "../data/battlefields";
import type { Battle } from "../types";
import { createFighter } from "./createFighter";
import { createRng } from "./createRng";
import { pickRandom } from "./pickRandom";

export function createBattle(seed: number): Battle {
  const rng = createRng(seed);
  const player = createFighter("player", rng);
  const enemy = createFighter("enemy", rng);
  if (enemy.name === player.name) enemy.name = `Dark ${enemy.name}`;
  const field = pickRandom(BATTLEFIELDS, rng);
  return {
    seed, turn: 1, battlefieldId: field.id, player, enemy,
    log: [`The duel begins in the ${field.name}.`], lastEnemyAction: "", winner: null,
  };
}
