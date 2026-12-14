import type { Battle } from "../types";

export const SAVE_KEY = "arcane-clash-battle";

// Browser-only save until Supabase is connected.
export function saveBattle(battle: Battle): void {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(battle)); } catch { /* storage blocked */ }
}
