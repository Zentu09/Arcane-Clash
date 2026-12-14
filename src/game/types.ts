export type Side = "player" | "enemy";
export type StatusId = "burn" | "bleed" | "stun" | "slow" | "weaken" | "shield";

export interface Ability {
  name: string; description: string; manaCost: number; power: number;
  range: "melee" | "mid" | "far"; cooldown: number; effect: string;
  status?: StatusId; limitation: string; counter: string;
}
export interface Affinity {
  id: string; name: string; color: string; drawingIdea: string; abilities: Ability[];
}
export interface Weapon { id: string; name: string; drawingIdea: string; attack: number; accuracy: number; }
export interface Battlefield { id: string; name: string; drawingIdea: string; boosts: string; features: string[]; }
export type Personality = "aggressive" | "tactical" | "defensive" | "unpredictable";

export interface Fighter {
  side: Side; name: string; affinityId: string; weaponId: string; personality: Personality;
  hp: number; mana: number; speed: number; control: number; defense: number; attack: number;
  cooldowns: number[];                       // one per ability
  statuses: { id: StatusId; turns: number }[];
}
export type Action =
  | { type: "attack" } | { type: "defend" } | { type: "evade" }
  | { type: "ability"; index: number }       // index 3 = ultimate
  | { type: "creative"; text: string };

export interface Battle {
  seed: number; turn: number; battlefieldId: string;
  player: Fighter; enemy: Fighter; log: string[];
  lastEnemyAction: string; winner: Side | "draw" | null;
}
