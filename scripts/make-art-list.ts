import { writeFileSync } from "node:fs";
import { AFFINITIES } from "../src/game/data/affinities";
import { BATTLEFIELDS } from "../src/game/data/battlefields";
import { STATUSES } from "../src/game/data/statuses";
import { WEAPONS } from "../src/game/data/weapons";

const out = [
  "# Arcane Clash art list", "",
  "Save drawings as PNG with the exact file name, inside `public/assets/`.",
  "Use transparent backgrounds (except battlefields). Draw fighters facing RIGHT.", "",
  "Priority: 1) fighters  2) battlefields  3) status icons  4) affinity icons  5) weapons and effects", "",
  "## Magic attributes",
  "Fighter: 64x64. Icon: 32x32. Effect: 64x64. (Effects and weapons are not shown in the game yet.)", "",
  "| Magic | Color | Icon idea | Files | Ultimate |", "|---|---|---|---|---|",
  ...AFFINITIES.map((a) => `| ${a.name} | ${a.color} | ${a.drawingIdea} | fighters/${a.id}.png, affinities/${a.id}.png, effects/${a.id}.png | ${a.abilities[3].name} |`),
  "", "## Weapons (32x32)", "| Weapon | Idea | File |", "|---|---|---|",
  ...WEAPONS.map((w) => `| ${w.name} | ${w.drawingIdea} | weapons/${w.id}.png |`),
  "", "## Battlefields (320x180)", "| Place | Idea | File |", "|---|---|---|",
  ...BATTLEFIELDS.map((b) => `| ${b.name} | ${b.drawingIdea} | backgrounds/${b.id}.png |`),
  "", "## Status icons (16x16)", "| Status | Idea | File |", "|---|---|---|",
  ...Object.entries(STATUSES).map(([id, s]) => `| ${s.name} | ${s.drawingIdea} | status/${id}.png |`),
];
writeFileSync("docs/ART_LIST.md", out.join("\n") + "\n");
