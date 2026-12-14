import { PixelButton } from "../ui/PixelButton";

export function TitleScreen({ onStart, onContinue }: { onStart: () => void; onContinue?: () => void }) {
  return (
    <section className="title">
      <h1>ARCANE<br />CLASH</h1>
      <p>Outsmart your rival with imagination and strategy.</p>
      <PixelButton tone="gold" onClick={onStart}>Start Battle</PixelButton>
      {onContinue && <PixelButton tone="cyan" onClick={onContinue}>Continue</PixelButton>}
    </section>
  );
}
