export function PixelBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bar" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span>{label}</span>
      <div className="track"><div className="fill" style={{ width: `${value}%`, background: color }} /></div>
      <b>{value}</b>
    </div>
  );
}
