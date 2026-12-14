"use client";
import { useState } from "react";

/** Shows your drawing from public/assets, or a labelled placeholder until it exists. */
export function PixelSprite({ path, size, color, flip }: { path: string; size: number; color: string; flip?: boolean }) {
  const [missing, setMissing] = useState(false);
  const style = { width: size, height: size, transform: flip ? "scaleX(-1)" : undefined };
  if (missing)
    return (
      <div className="placeholder" style={{ ...style, transform: undefined, borderColor: color, color }} title={path}>
        <span>{path.split("/").pop()}</span>
      </div>
    );
  return <img className="sprite" style={style} src={`/assets/${path}`} alt="" onError={() => setMissing(true)} />;
}
