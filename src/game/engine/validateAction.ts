import type { Action, Battle, Fighter } from "../types";
import { getActionCost } from "./getActionCost";

/** Returns an error message, or null when the action is allowed. */
export function validateAction(battle: Battle, fighter: Fighter, action: Action): string | null {
  if (battle.winner) return "The battle is already over.";
  if (action.type === "creative" && action.text.trim().length < 5) return "Describe your technique first.";
  if (action.type === "ability" && fighter.cooldowns[action.index] > 0)
    return `Still cooling down (${fighter.cooldowns[action.index]} turns).`;
  const cost = getActionCost(battle, fighter, action);
  if (cost > fighter.mana)
    return `Needs ${cost} mana, you have ${fighter.mana}. Try a smaller version with fewer effects.`;
  return null;
}
