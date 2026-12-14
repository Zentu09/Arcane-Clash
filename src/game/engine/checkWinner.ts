import type { Battle } from "../types";

export function checkWinner(battle: Battle): Battle["winner"] {
  const p = battle.player.hp <= 0, e = battle.enemy.hp <= 0;
  if (p && e) return "draw";
  if (e) return "player";
  if (p) return "enemy";
  return null;
}
