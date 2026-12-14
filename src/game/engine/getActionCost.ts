import { getAffinity } from "../data/lookup";
import type { Action, Battle, Fighter } from "../types";
import { interpretCreativeAction } from "./interpretCreativeAction";

export function getActionCost(battle: Battle, fighter: Fighter, action: Action): number {
  if (action.type === "evade") return 5;
  if (action.type === "ability") return getAffinity(fighter.affinityId).abilities[action.index].manaCost;
  if (action.type === "creative") return interpretCreativeAction(action.text, battle.battlefieldId).manaCost;
  return 0;
}
