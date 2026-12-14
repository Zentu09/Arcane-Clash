import { AFFINITIES } from "../data/affinities";

// Each affinity beats the ones 1 and 5 steps ahead: everyone has 2 strengths, 2 weaknesses.
export function getCompatibility(attackerId: string, defenderId: string): number {
  const n = AFFINITIES.length;
  const a = AFFINITIES.findIndex((x) => x.id === attackerId);
  const d = AFFINITIES.findIndex((x) => x.id === defenderId);
  const step = (d - a + n) % n;
  if (step === 1 || step === 5) return 1.25;
  if (step === n - 1 || step === n - 5) return 0.8;
  return 1;
}
