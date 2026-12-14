import { listLegalActions } from "../src/game/ai/listLegalActions";
import { createBattle } from "../src/game/engine/createBattle";
import { createRng } from "../src/game/engine/createRng";
import { pickRandom } from "../src/game/engine/pickRandom";
import { resolveTurn } from "../src/game/engine/resolveTurn";

const results = { player: 0, enemy: 0, draw: 0, unfinished: 0 };
let turns = 0, broken = 0;
for (let seed = 1; seed <= 2000; seed++) {
  let battle = createBattle(seed);
  const rng = createRng(seed * 31);
  while (!battle.winner && battle.turn < 100) {
    const legal = listLegalActions(battle, battle.player);
    battle = resolveTurn(battle, pickRandom(legal, rng)).battle;
    for (const f of [battle.player, battle.enemy])
      if (f.mana < 0 || f.mana > 100 || f.hp < 0) broken++;
  }
  results[battle.winner ?? "unfinished"]++;
  turns += battle.turn - 1;
}
console.log(results, "avg turns:", (turns / 2000).toFixed(1), "rule breaks:", broken);
