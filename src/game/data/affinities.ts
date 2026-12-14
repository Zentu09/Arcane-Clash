import type { Ability, Affinity, StatusId } from "../types";

type Spell = [name: string, description: string];

// Every affinity uses the same numbers, so none starts stronger than another.
function makeKit(strike: Spell, heavy: Spell, control: Spell, ultimate: Spell, status: StatusId): Ability[] {
  return [
    { name: strike[0], description: strike[1], manaCost: 12, power: 14, range: "mid", cooldown: 0,
      effect: "Quick damage", limitation: "Low power", counter: "Defend" },
    { name: heavy[0], description: heavy[1], manaCost: 28, power: 25, range: "far", cooldown: 2,
      effect: "Heavy damage", limitation: "2 turn cooldown", counter: "Evade" },
    { name: control[0], description: control[1], manaCost: 22, power: 12, range: "mid", cooldown: 3,
      effect: `Inflicts ${status}`, status, limitation: "Weak damage", counter: "Evade" },
    { name: ultimate[0], description: ultimate[1], manaCost: 75, power: 46, range: "far", cooldown: 5,
      effect: "Ultimate blast", limitation: "Very expensive", counter: "Defend or evade" },
  ];
}

// Order matters: see getCompatibility.ts
export const AFFINITIES: Affinity[] = [
  { id: "gravity", name: "Gravity", color: "#8b5cf6", drawingIdea: "Black orb with purple rings and pebbles floating up",
    abilities: makeKit(["Weight Drop", "Crush one spot with sudden weight"], ["Orbit Crush", "Spinning rocks slam inward"], ["Heavy Field", "The ground pulls at the foe's legs"], ["Singularity", "A collapsing black star"], "slow") },
  { id: "memory", name: "Memory", color: "#f0abfc", drawingIdea: "Floating open book or glass shard showing an eye",
    abilities: makeKit(["Echo Cut", "Replay an old wound"], ["Flashback Flood", "Drown the mind in past battles"], ["Forget Stance", "The foe forgets how to hold a guard"], ["Total Recall", "Every hit ever felt returns at once"], "weaken") },
  { id: "blood", name: "Blood", color: "#ef4444", drawingIdea: "Red droplet with sound-wave rings",
    abilities: makeKit(["Crimson Needle", "A hardened drop flies like a bullet"], ["Pulse Burst", "Resonate with the foe's heartbeat"], ["Open Vein", "A cut that refuses to close"], ["Red Cathedral", "Towers of crystallized blood erupt"], "bleed") },
  { id: "star", name: "Star", color: "#fbbf24", drawingIdea: "Gold four-point star with a small crown",
    abilities: makeKit(["Star Dart", "Throw a shard of starlight"], ["Meteor Script", "Write a falling star's path"], ["Solar Brand", "A burning mark from the sun"], ["Sovereign Nova", "Command a star to burst"], "burn") },
  { id: "time", name: "Time", color: "#22d3ee", drawingIdea: "Cracked hourglass with sand frozen midair",
    abilities: makeKit(["Skipped Second", "Strike between two moments"], ["Fracture Wave", "Shattered seconds cut like glass"], ["Stasis Pin", "Freeze the foe for an instant"], ["Broken Clock", "Many futures strike together"], "stun") },
  { id: "sound", name: "Sound", color: "#34d399", drawingIdea: "Speaker-like rings or a glowing tuning fork",
    abilities: makeKit(["Sharp Note", "A needle of pure pitch"], ["Bass Cannon", "A wall of pressure"], ["Ringing Ears", "Disorienting feedback"], ["World Chorus", "The whole battlefield screams"], "stun") },
  { id: "probability", name: "Probability", color: "#a3e635", drawingIdea: "Two dice orbiting a clover",
    abilities: makeKit(["Lucky Shot", "The unlikely path hits"], ["Bad Omen", "Every bad chance happens"], ["Jinx", "Luck drains from the foe"], ["Impossible Outcome", "Force the one-in-a-million"], "weaken") },
  { id: "shadow", name: "Shadow", color: "#6366f1", drawingIdea: "Dark puppet hand with strings",
    abilities: makeKit(["Shade Claw", "Your shadow swipes"], ["Puppet Army", "Silhouettes attack from all sides"], ["Binding Strings", "Sew the foe's shadow to the floor"], ["Night Theatre", "The foe becomes the puppet"], "slow") },
  { id: "erasure", name: "Erasure", color: "#e5e7eb", drawingIdea: "White square 'hole' with glitchy edges",
    abilities: makeKit(["Delete Point", "Remove a tiny piece of space"], ["Null Line", "Erase everything along a line"], ["Erase Strength", "Delete the idea of their power"], ["Unwritten", "Remove them from the page"], "weaken") },
  { id: "crystal", name: "Crystal", color: "#67e8f9", drawingIdea: "Cluster of 3 pointed blue gems",
    abilities: makeKit(["Shard Toss", "Flick a razor gem"], ["Prism Lance", "Focused light through crystal"], ["Geode Snare", "Jagged growth cuts and holds"], ["Diamond Garden", "A forest of spikes blooms"], "bleed") },
  { id: "storm", name: "Storm", color: "#60a5fa", drawingIdea: "Lightning bolt through a small cloud",
    abilities: makeKit(["Spark Jab", "A fast arc of lightning"], ["Thunder Spear", "Javelin of lightning"], ["Static Lock", "Muscles seize up"], ["Heaven Split", "The sky tears open"], "stun") },
  { id: "flame", name: "Flame", color: "#fb923c", drawingIdea: "Flame with a face or a phoenix feather",
    abilities: makeKit(["Ember Flick", "A spitting spark"], ["Phoenix Dive", "A bird of fire crashes down"], ["Cinder Cloak", "Clinging ash keeps burning"], ["Last Sunset", "The horizon catches fire"], "burn") },
];
