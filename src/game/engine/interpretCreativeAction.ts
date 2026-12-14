import { getBattlefield } from "../data/lookup";
import type { StatusId } from "../types";

export interface Intent {
  manaCost: number; power: number; accuracy: number; status?: StatusId;
  usesField: boolean; defensive: boolean;
}

// TEMPORARY keyword reader. The LLM will replace this later, but the server
// will still clamp whatever it returns, the same way this does.
const EFFECTS: [StatusId, RegExp][] = [
  ["burn", /burn|fire|flame|explo|ignite|solar/i],
  ["stun", /stun|freeze time|paraly|shock|blind/i],
  ["slow", /slow|gravity|bind|trap|pull|chain/i],
  ["bleed", /bleed|cut|slice|shard|blade|pierce/i],
  ["weaken", /weaken|drain|erase|forget|curse/i],
];
const BIG = /singularity|collapse|entire|whole|battlefield|every|all of|galaxy|world|meteor|annihil/i;
const MANY = /several|many|multiple|hundreds|thousands|swarm|rain|storm of|army/i;
const GUARD = /shield|barrier|protect|wall around|guard myself/i;

export function interpretCreativeAction(text: string, battlefieldId: string): Intent {
  const clean = text.slice(0, 500);
  const statuses = EFFECTS.filter(([, re]) => re.test(clean)).map(([s]) => s);
  const scale = (BIG.test(clean) ? 2 : 0) + (MANY.test(clean) ? 1 : 0);
  const complexity = scale + statuses.length; // ideas count, not length
  const usesField = getBattlefield(battlefieldId).features.some((f) => new RegExp(`\\b${f}`, "i").test(clean));
  const manaCost = Math.min(100, 10 + complexity * 12);
  return {
    manaCost,
    power: Math.round(10 + (manaCost - 10) * 0.55),
    accuracy: Math.max(0.55, 0.85 - scale * 0.08) + (usesField ? 0.1 : 0),
    status: statuses[0],
    usesField,
    defensive: GUARD.test(clean),
  };
}
