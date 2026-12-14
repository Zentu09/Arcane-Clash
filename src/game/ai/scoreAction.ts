import { getActionCost } from "../engine/getActionCost";
import { getMoveStats } from "../engine/getMoveStats";
import type { Action, Battle } from "../types";

export function scoreAction(battle: Battle, action: Action): number {
  const me = battle.enemy, foe = battle.player;
  const bias = me.personality;
  const move = getMoveStats(battle, me, action);
  if (!move) {
    let score = action.type === "defend" ? 6 : 5;
    if (me.mana < 25) score += 8;
    if (me.hp < 35 || foe.mana >= 75) score += 6;
    return bias === "defensive" ? score + 6 : score;
  }
  let score = move.power * move.accuracy - getActionCost(battle, me, action) * 0.2;
  if (move.status && !foe.statuses.some((s) => s.id === move.status)) score += 7;
  if (move.power >= foe.hp) score += 40;
  return bias === "aggressive" ? score * 1.25 : score;
}
