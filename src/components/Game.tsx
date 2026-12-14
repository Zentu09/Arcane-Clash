"use client";
import { useEffect, useState } from "react";
import { createBattle } from "../game/engine/createBattle";
import { resolveTurn } from "../game/engine/resolveTurn";
import { loadBattle } from "../game/storage/loadBattle";
import { saveBattle } from "../game/storage/saveBattle";
import type { Action, Battle } from "../game/types";
import { ArenaScreen } from "./screens/ArenaScreen";
import { GenerateScreen } from "./screens/GenerateScreen";
import { TitleScreen } from "./screens/TitleScreen";

export function Game() {
  const [screen, setScreen] = useState<"title" | "generate" | "arena">("title");
  const [battle, setBattle] = useState<Battle | null>(null);
  const [saved, setSaved] = useState<Battle | null>(null);
  const [error, setError] = useState("");

  useEffect(() => { if (screen === "title") setSaved(loadBattle()); }, [screen]);

  const start = () => { setBattle(createBattle(Date.now() % 1e9)); setError(""); setScreen("generate"); };
  const fight = () => { saveBattle(battle!); setScreen("arena"); };
  const resume = () => { setBattle(saved); setError(""); setScreen("arena"); };
  const act = (action: Action) => {
    const result = resolveTurn(battle!, action);
    setError(result.error ?? "");
    if (result.error) return false;
    setBattle(result.battle);
    saveBattle(result.battle);
    return true;
  };

  return (
    <main>
      {screen === "title" && <TitleScreen onStart={start} onContinue={saved && !saved.winner ? resume : undefined} />}
      {screen === "generate" && battle && <GenerateScreen battle={battle} onFight={fight} onReroll={start} />}
      {screen === "arena" && battle && <ArenaScreen battle={battle} error={error} onAct={act} onExit={() => setScreen("title")} />}
    </main>
  );
}
