"use client";
import { useState } from "react";
import { getAffinity, getBattlefield } from "../../game/data/lookup";
import { interpretCreativeAction } from "../../game/engine/interpretCreativeAction";
import type { Action, Battle } from "../../game/types";
import { PixelButton } from "../ui/PixelButton";

export function ActionPanel({ battle, onAct }: { battle: Battle; onAct: (a: Action) => boolean }) {
  const [text, setText] = useState("");
  const me = battle.player;
  const cost = text.trim() ? interpretCreativeAction(text, battle.battlefieldId).manaCost : 0;
  return (
    <div className="panel">
      <div className="grid">
        <PixelButton onClick={() => onAct({ type: "attack" })}>Attack<small>0 MP</small></PixelButton>
        <PixelButton onClick={() => onAct({ type: "defend" })}>Defend<small>0 MP · +mana</small></PixelButton>
        <PixelButton onClick={() => onAct({ type: "evade" })}>Evade<small>5 MP</small></PixelButton>
        {getAffinity(me.affinityId).abilities.map((a, index) => (
          <PixelButton key={a.name} tone={index === 3 ? "gold" : "cyan"} title={`${a.description}. ${a.effect}.`}
            disabled={me.cooldowns[index] > 0 || me.mana < a.manaCost} onClick={() => onAct({ type: "ability", index })}>
            {a.name}<small>{me.cooldowns[index] ? `wait ${me.cooldowns[index]}` : `${a.manaCost} MP`}</small>
          </PixelButton>
        ))}
      </div>
      <label htmlFor="creative">Creative Action (try: {getBattlefield(battle.battlefieldId).features.join(", ")})</label>
      <textarea id="creative" value={text} maxLength={500} placeholder="I create miniature stars that orbit my foe..."
        onChange={(e) => setText(e.target.value)} />
      <PixelButton tone="gold" disabled={!text.trim()} onClick={() => { if (onAct({ type: "creative", text })) setText(""); }}>
        Cast{cost ? ` · ${cost} MP` : ""}
      </PixelButton>
    </div>
  );
}
