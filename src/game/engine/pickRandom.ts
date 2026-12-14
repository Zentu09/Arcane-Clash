export function pickRandom<T>(list: readonly T[], rng: () => number): T {
  return list[Math.floor(rng() * list.length)];
}
