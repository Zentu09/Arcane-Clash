import type { Battle, Fighter } from "../types";

export function endOfTurn(battle: Battle, fighter: Fighter, defended: boolean): void {
  for (const s of fighter.statuses) {
    if (s.id !== "burn" && s.id !== "bleed") continue;
    fighter.hp = Math.max(0, fighter.hp - 4);
    battle.log.push(`${fighter.name} suffers 4 ${s.id} damage.`);
  }
  // Stun lasts until the victim has skipped one turn (handled in resolveTurn).
  fighter.statuses = fighter.statuses
    .map((s) => (s.id === "stun" ? s : { ...s, turns: s.turns - 1 }))
    .filter((s) => s.turns > 0);
  fighter.cooldowns = fighter.cooldowns.map((c) => Math.max(0, c - 1));
  fighter.mana = Math.min(100, fighter.mana + (defended ? 16 : 10));
}
