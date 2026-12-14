import { chooseOpponentAction } from "../ai/chooseOpponentAction";
import type { Action, Battle, Fighter } from "../types";
import { applyStatus } from "./applyStatus";
import { checkWinner } from "./checkWinner";
import { createRng } from "./createRng";
import { endOfTurn } from "./endOfTurn";
import { getMoveStats } from "./getMoveStats";
import { hasStatus } from "./hasStatus";
import { narrateStance } from "./narrate";
import { payCost } from "./payCost";
import { resolveAction } from "./resolveAction";
import { validateAction } from "./validateAction";

/** The single authority on what happens. Never changes the battle passed in. */
export function resolveTurn(current: Battle, chosen: Action): { battle: Battle; error: string | null } {
  const stunned = hasStatus(current.player, "stun");
  if (!stunned) {
    const error = validateAction(current, current.player, chosen);
    if (error) return { battle: current, error };
  }
  const battle: Battle = structuredClone(current);
  const rng = createRng(battle.seed + battle.turn * 7919);
  // The AI decides from the state BEFORE your move, so it can't peek.
  const enemyChoice = chooseOpponentAction(current, createRng(battle.seed + battle.turn * 104729));
  battle.log.push(`— Turn ${battle.turn} —`);

  const take = (f: Fighter, a: Action): Action => {
    if (hasStatus(f, "stun")) {
      f.statuses = f.statuses.filter((s) => s.id !== "stun");
      battle.log.push(`${f.name} is stunned and cannot act!`);
      return { type: "attack" };
    }
    payCost(battle, f, a);
    if (getMoveStats(battle, f, a)?.shields) applyStatus(f, "shield");
    if (a.type === "defend" || a.type === "evade") battle.log.push(narrateStance(f.name, a.type));
    return a;
  };
  const wasStunned = { player: stunned, enemy: hasStatus(battle.enemy, "stun") };
  const mine = take(battle.player, chosen);
  const theirs = take(battle.enemy, enemyChoice);

  const playerFirst = battle.player.speed + rng() * 4 >= battle.enemy.speed + rng() * 4;
  const order = [
    { actor: battle.player, action: mine, target: battle.enemy, targetAction: theirs },
    { actor: battle.enemy, action: theirs, target: battle.player, targetAction: mine },
  ];
  if (!playerFirst) order.reverse();

  for (const o of order) {
    if (o.actor.hp <= 0 || wasStunned[o.actor.side]) continue;
    if (hasStatus(o.actor, "stun")) { // stunned before acting: lose this action only
      o.actor.statuses = o.actor.statuses.filter((x) => x.id !== "stun");
      battle.log.push(`${o.actor.name} is stunned mid-cast!`);
      continue;
    }
    resolveAction(battle, o.actor, o.action, o.target, o.targetAction, rng);
  }
  endOfTurn(battle, battle.player, mine.type === "defend");
  endOfTurn(battle, battle.enemy, theirs.type === "defend");

  battle.lastEnemyAction = JSON.stringify(enemyChoice);
  battle.winner = checkWinner(battle);
  battle.turn += 1;
  return { battle, error: null };
}
