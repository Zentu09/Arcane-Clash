import type { Fighter } from "../types";
import { hasStatus } from "./hasStatus";

export function calculateHitChance(base: number, attacker: Fighter, defender: Fighter, evading: boolean): number {
  let chance = base + (attacker.control - 10) * 0.01 - (defender.speed - 10) * 0.01;
  if (evading) chance -= 0.45;
  if (hasStatus(defender, "slow")) chance += 0.15;
  return Math.min(0.97, Math.max(0.15, chance));
}
