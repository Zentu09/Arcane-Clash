import type { Action, Battle, Fighter } from "../types";
import { applyStatus } from "./applyStatus";
import { calculateDamage } from "./calculateDamage";
import { calculateHitChance } from "./calculateHitChance";
import { getCompatibility } from "./getCompatibility";
import { getMoveStats } from "./getMoveStats";
import { hasStatus } from "./hasStatus";
import { narrateHit, narrateMiss } from "./narrate";

/** One fighter's offensive move. Mutates the copy of the battle made by resolveTurn. */
export function resolveAction(
  battle: Battle, actor: Fighter, action: Action, target: Fighter, targetAction: Action, rng: () => number,
): void {
  const move = getMoveStats(battle, actor, action);
  if (!move) return;

  const chance = calculateHitChance(move.accuracy, actor, target, targetAction.type === "evade");
  if (rng() > chance) {
    battle.log.push(narrateMiss(actor.name, move.name, target.name));
    return;
  }
  const compat = move.magical ? getCompatibility(actor.affinityId, target.affinityId) : 1;
  const guarded = targetAction.type === "defend" || hasStatus(target, "shield");
  const { damage, critical } = calculateDamage(move.power, actor, target, compat, guarded, rng);
  target.hp = Math.max(0, target.hp - damage);
  battle.log.push(narrateHit(actor.name, move.name, target.name, damage, critical));
  if (move.status && !guarded && target.hp > 0) {
    applyStatus(target, move.status);
    battle.log.push(`${target.name} is afflicted with ${move.status}.`);
  }
}
