import { describe, expect, it } from 'vitest';
import { allInterview } from '../content';
import { pickMock } from './mock';

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

describe('timed practice picker', () => {
  for (const count of [5, 8, 12, 20]) {
    it(`all, ${count} questions: right count, no duplicates`, () => {
      for (let s = 1; s <= 20; s++) {
        const picked = pickMock(allInterview, count, 'all', seeded(s));
        expect(picked.length).toBe(count);
        expect(new Set(picked.map((x) => x.key)).size).toBe(count);
      }
    });
  }

  it('technical / scenario filters return only that type', () => {
    for (const mix of ['technical', 'scenario'] as const) {
      const picked = pickMock(allInterview, 8, mix, seeded(3));
      expect(picked.length).toBe(8);
      expect(picked.every((x) => x.qa.type === mix)).toBe(true);
    }
  });
});
