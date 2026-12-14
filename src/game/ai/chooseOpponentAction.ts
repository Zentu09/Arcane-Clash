import type { Action, Battle } from "../types";
import { listLegalActions } from "./listLegalActions";
import { scoreAction } from "./scoreAction";

// Rule-based for now. It can only pick legal actions, so it cannot cheat.
export function chooseOpponentAction(battle: Battle, rng: () => number): Action {
  const noise = battle.enemy.personality === "unpredictable" ? 20 : 8;
  const ranked = listLegalActions(battle, battle.enemy)
    .map((action) => {
      const repeat = JSON.stringify(action) === battle.lastEnemyAction ? 6 : 0;
      return { action, score: scoreAction(battle, action) - repeat + rng() * noise };
    })
    .sort((a, b) => b.score - a.score);
  return ranked[0]?.action ?? { type: "attack" };
}
