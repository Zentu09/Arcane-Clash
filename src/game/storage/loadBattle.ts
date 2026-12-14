import type { Battle } from "../types";
import { SAVE_KEY } from "./saveBattle";

export function loadBattle(): Battle | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? (JSON.parse(raw) as Battle) : null;
  } catch { return null; }
}
