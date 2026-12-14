import { getAffinity } from "../data/lookup";
import type { Action, Battle, Fighter } from "../types";
import { getActionCost } from "./getActionCost";

export function payCost(battle: Battle, fighter: Fighter, action: Action): void {
  fighter.mana -= getActionCost(battle, fighter, action);
  if (action.type === "ability") {
    const { cooldown } = getAffinity(fighter.affinityId).abilities[action.index];
    fighter.cooldowns[action.index] = cooldown ? cooldown + 1 : 0; // +1: ticks at end of this turn
  }
}
