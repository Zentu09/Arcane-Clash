import { getAffinity, getWeapon } from "../../game/data/lookup";
import type { Fighter } from "../../game/types";
import { PixelBar } from "../ui/PixelBar";
import { PixelSprite } from "../ui/PixelSprite";

export function FighterCard({ fighter }: { fighter: Fighter }) {
  const affinity = getAffinity(fighter.affinityId);
  const weapon = getWeapon(fighter.weaponId);
  return (
    <div className="panel fighter">
      <h3>{fighter.side === "player" ? "YOU" : "FOE"}: {fighter.name}</h3>
      <p style={{ color: affinity.color }}>{affinity.name} · {weapon.name}</p>
      <PixelBar label="HP" value={fighter.hp} color="#f43f5e" />
      <PixelBar label="MP" value={fighter.mana} color="#22d3ee" />
      <div className="chips">
        {fighter.statuses.map((s) => (
          <span key={s.id}><PixelSprite path={`status/${s.id}.png`} size={16} color="#fbbf24" /> {s.id}</span>
        ))}
      </div>
    </div>
  );
}
