import { getAffinity, getBattlefield } from "../../game/data/lookup";
import type { Battle, Fighter } from "../../game/types";
import { PixelSprite } from "../ui/PixelSprite";

export function Stage({ battle }: { battle: Battle }) {
  const field = getBattlefield(battle.battlefieldId);
  const sprite = (f: Fighter) => (
    <div className="actor" key={`${f.side}-${f.hp}`}>
      <PixelSprite path={`fighters/${f.affinityId}.png`} size={128} color={getAffinity(f.affinityId).color} flip={f.side === "enemy"} />
    </div>
  );
  return (
    <div className="stage" style={{ backgroundImage: `url(/assets/backgrounds/${field.id}.png), linear-gradient(#1e1b4b 0 68%, #3b2a75 68% 72%, #241a52 72%)` }}>
      <div className="stage-label">{field.name} · Turn {battle.turn}</div>
      {sprite(battle.player)}
      <strong>VS</strong>
      {sprite(battle.enemy)}
    </div>
  );
}
