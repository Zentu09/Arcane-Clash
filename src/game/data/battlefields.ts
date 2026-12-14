import type { Battlefield } from "../types";

export const BATTLEFIELDS: Battlefield[] = [
  { id: "floating-islands", name: "Floating Islands", drawingIdea: "Rock islands in a purple sky", boosts: "gravity", features: ["island", "rock", "cliff", "wind"] },
  { id: "ancient-ruins", name: "Ancient Ruins", drawingIdea: "Broken pillars with glowing runes", boosts: "memory", features: ["pillar", "rune", "ruin", "statue"] },
  { id: "frozen-ocean", name: "Frozen Ocean", drawingIdea: "Cracked ice, aurora sky", boosts: "crystal", features: ["ice", "water", "freeze", "frozen"] },
  { id: "volcanic-waste", name: "Volcanic Wasteland", drawingIdea: "Lava rivers, black rock", boosts: "flame", features: ["lava", "volcano", "ash", "magma"] },
  { id: "astral-rift", name: "Astral Rift", drawingIdea: "Deep space, floating stairs", boosts: "star", features: ["constellation", "void", "rift", "comet"] },
  { id: "collapsing-city", name: "Collapsing City", drawingIdea: "Leaning towers and cables", boosts: "storm", features: ["metal", "tower", "building", "cable"] },
  { id: "enchanted-forest", name: "Enchanted Forest", drawingIdea: "Giant trees, glowing mushrooms", boosts: "shadow", features: ["tree", "root", "shadow", "mushroom"] },
  { id: "abandoned-kingdom", name: "Abandoned Kingdom", drawingIdea: "Empty throne and torn banners", boosts: "time", features: ["throne", "banner", "clock", "wall"] },
];
