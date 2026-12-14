"use client";
import { useEffect, useRef } from "react";

export function CombatLog({ lines }: { lines: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [lines.length]);
  return (
    <div className="panel log" ref={box} aria-live="polite">
      {lines.map((line, i) => <p key={i}>{line}</p>)}
    </div>
  );
}
