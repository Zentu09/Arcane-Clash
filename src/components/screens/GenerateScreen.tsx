import { getAffinity, getBattlefield, getWeapon } from "../../game/data/lookup";
import type { Battle, Fighter } from "../../game/types";
import { PixelButton } from "../ui/PixelButton";
import { PixelSprite } from "../ui/PixelSprite";

export function GenerateScreen({ battle, onFight, onReroll }: { battle: Battle; onFight: () => void; onReroll: () => void }) {
  const field = getBattlefield(battle.battlefieldId);
  const card = (f: Fighter) => {
    const a = getAffinity(f.affinityId);
    return (
      <div className="panel">
        <h3>{f.side === "player" ? "YOU" : "FOE"}: {f.name}</h3>
        <PixelSprite path={`affinities/${a.id}.png`} size={64} color={a.color} />
        <p style={{ color: a.color }}>{a.name} Magic</p>
        <p>{getWeapon(f.weaponId).name} · {f.personality}</p>
        <ul>{a.abilities.map((x, i) => (
          <li key={x.name} className={i === 3 ? "ult" : ""}><b>{x.name}</b> ({x.manaCost} MP): {x.description}. {x.effect}. Counter: {x.counter}.</li>
        ))}</ul>
      </div>
    );
  };
  return (
    <section>
      <h2>{field.name}</h2>
      <p className="center">Boosts {getAffinity(field.boosts).name} magic</p>
      <div className="two">{card(battle.player)}{card(battle.enemy)}</div>
      <div className="row">
        <PixelButton tone="gold" onClick={onFight}>Fight!</PixelButton>
        <PixelButton onClick={onReroll}>Reroll</PixelButton>
      </div>
    </section>
  );
}
