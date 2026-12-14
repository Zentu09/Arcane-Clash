import type { Action, Battle } from "../../game/types";
import { ActionPanel } from "../arena/ActionPanel";
import { CombatLog } from "../arena/CombatLog";
import { FighterCard } from "../arena/FighterCard";
import { Stage } from "../arena/Stage";
import { PixelButton } from "../ui/PixelButton";

const RESULT = { player: "VICTORY!", enemy: "DEFEAT", draw: "DRAW" };

export function ArenaScreen({ battle, error, onAct, onExit }:
  { battle: Battle; error: string; onAct: (a: Action) => boolean; onExit: () => void }) {
  return (
    <section>
      <div className="two"><FighterCard fighter={battle.player} /><FighterCard fighter={battle.enemy} /></div>
      <Stage battle={battle} />
      {error && <p className="error" role="alert">{error}</p>}
      <CombatLog lines={battle.log} />
      {battle.winner ? (
        <div className="row"><h2>{RESULT[battle.winner]}</h2><PixelButton tone="gold" onClick={onExit}>Main Menu</PixelButton></div>
      ) : (
        <ActionPanel battle={battle} onAct={onAct} />
      )}
    </section>
  );
}
