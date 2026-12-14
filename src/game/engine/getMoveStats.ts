import { getAffinity, getBattlefield, getWeapon } from "../data/lookup";
import type { Action, Battle, Fighter, StatusId } from "../types";
import { interpretCreativeAction } from "./interpretCreativeAction";

export interface Move {
  name: string; power: number; accuracy: number; status?: StatusId; magical: boolean; shields: boolean;
}

/** Turns an offensive action into numbers. Defend and evade return null. */
export function getMoveStats(battle: Battle, fighter: Fighter, action: Action): Move | null {
  const boost = getBattlefield(battle.battlefieldId).boosts === fighter.affinityId ? 1.1 : 1;
  if (action.type === "attack") {
    const w = getWeapon(fighter.weaponId);
    return { name: w.name, power: w.attack, accuracy: w.accuracy, magical: false, shields: false };
  }
  if (action.type === "ability") {
    const a = getAffinity(fighter.affinityId).abilities[action.index];
    return { name: a.name, power: a.power * boost, accuracy: action.index === 3 ? 0.8 : 0.86,
      status: a.status, magical: true, shields: false };
  }
  if (action.type === "creative") {
    const i = interpretCreativeAction(action.text, battle.battlefieldId);
    return { name: "Creative Technique", power: i.power * boost, accuracy: i.accuracy,
      status: i.status, magical: true, shields: i.defensive };
  }
  return null;
}
