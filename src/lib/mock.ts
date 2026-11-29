import { shuffle } from './random';

export type MockMix = 'all' | 'technical' | 'scenario';

interface Pickable {
  qa: { type: 'technical' | 'scenario'; q: string };
}

/** Pick `count` random questions for a timed practice round (no duplicates). */
export function pickMock<T extends Pickable>(all: readonly T[], count: number, mix: MockMix, rng: () => number = Math.random): T[] {
  const pool = mix === 'all' ? all : all.filter((x) => x.qa.type === mix);
  return shuffle(pool, rng).slice(0, count);
}
