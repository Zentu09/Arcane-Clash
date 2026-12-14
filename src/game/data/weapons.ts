import type { Weapon } from "../types";

export const WEAPONS: Weapon[] = [
  { id: "sword", name: "Rune Sword", drawingIdea: "Blade with glowing letters", attack: 12, accuracy: 0.85 },
  { id: "scythe", name: "Void Scythe", drawingIdea: "Long curved blade, dark handle", attack: 14, accuracy: 0.78 },
  { id: "bow", name: "Astral Bow", drawingIdea: "Bow with a string made of light", attack: 11, accuracy: 0.9 },
  { id: "staff", name: "Orb Staff", drawingIdea: "Wooden staff holding a floating orb", attack: 10, accuracy: 0.92 },
  { id: "gauntlets", name: "Titan Gauntlets", drawingIdea: "Two oversized stone fists", attack: 13, accuracy: 0.82 },
  { id: "daggers", name: "Twin Daggers", drawingIdea: "Two short crossed knives", attack: 10, accuracy: 0.94 },
  { id: "grimoire", name: "Chained Grimoire", drawingIdea: "Thick book wrapped in chains", attack: 11, accuracy: 0.88 },
  { id: "chain", name: "Comet Chain", drawingIdea: "Chain with a spiked glowing weight", attack: 13, accuracy: 0.8 },
];
