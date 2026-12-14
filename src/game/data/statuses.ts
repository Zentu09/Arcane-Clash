import type { StatusId } from "../types";

export const STATUSES: Record<StatusId, { name: string; turns: number; drawingIdea: string }> = {
  burn:   { name: "Burn", turns: 3, drawingIdea: "Small orange flame" },
  bleed:  { name: "Bleed", turns: 3, drawingIdea: "Red droplet" },
  stun:   { name: "Stun", turns: 1, drawingIdea: "Three yellow stars" },
  slow:   { name: "Slow", turns: 2, drawingIdea: "Snail or downward arrow" },
  weaken: { name: "Weaken", turns: 2, drawingIdea: "Broken sword" },
  shield: { name: "Shield", turns: 1, drawingIdea: "Blue shield" },
};
