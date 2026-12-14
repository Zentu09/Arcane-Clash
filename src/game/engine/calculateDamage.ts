import type { Fighter } from "../types";
import { hasStatus } from "./hasStatus";

export function calculateDamage(
  power: number, attacker: Fighter, defender: Fighter,
  compatibility: number, defending: boolean, rng: () => number,
): { damage: number; critical: boolean } {
  const critical = rng() < 0.1;
  let damage = power * (1 + (attacker.attack - defender.defense) * 0.02) * compatibility;
  damage *= 0.9 + rng() * 0.2;
  if (critical) damage *= 1.5;
  if (hasStatus(attacker, "weaken")) damage *= 0.75;
  if (defending) damage *= 0.45;
  return { damage: Math.max(1, Math.round(damage)), critical };
}
