// Narration only describes results the engine already decided.
export function narrateHit(who: string, move: string, foe: string, damage: number, critical: boolean): string {
  return `${who} unleashes ${move}! ${critical ? "The air splits — CRITICAL! " : ""}${foe} takes ${damage} damage.`;
}
export const narrateMiss = (who: string, move: string, foe: string) =>
  `${who} unleashes ${move}, but ${foe} slips away. It misses!`;
export const narrateStance = (who: string, stance: "defend" | "evade") =>
  stance === "defend" ? `${who} raises a guard.` : `${who} shifts their footing, ready to dodge.`;
