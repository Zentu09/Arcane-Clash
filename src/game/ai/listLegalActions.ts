import { validateAction } from "../engine/validateAction";
import type { Action, Battle, Fighter } from "../types";

export function listLegalActions(battle: Battle, fighter: Fighter): Action[] {
  const all: Action[] = [{ type: "attack" }, { type: "defend" }, { type: "evade" },
    ...[0, 1, 2, 3].map((index): Action => ({ type: "ability", index }))];
  return all.filter((a) => !validateAction(battle, fighter, a));
}
