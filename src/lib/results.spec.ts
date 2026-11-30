import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { results } from './results.ts';

const backups = new URL('../../results/', import.meta.url);
const backupYears = readdirSync(backups)
  .filter((dir) => existsSync(new URL(`${dir}/results.csv`, backups)))
  .map(Number);

describe('results', () => {
  it('lists every year once, newest first, back to 2003', () => {
    const newest = Math.max(...results.map((r) => r.year));
    const expected = Array.from({ length: newest - 2003 + 1 }, (_, i) => newest - i);
    expect(results.map((r) => r.year)).toEqual(expected);
  });

  it.each(results)('$year has valid links', ({ url, wayback }) => {
    for (const link of wayback ? [url, wayback] : [url]) {
      expect(link).toMatch(/^https?:\/\//);
      expect(URL.canParse(link), link).toBe(true);
    }
  });

  it.each(backupYears)('%i finisher count matches its results.csv', (year) => {
    const csv = readFileSync(new URL(`${year}/results.csv`, backups), 'utf8');
    const rows = csv.trim().split(/\r?\n/).length - 1; // minus the header
    expect(results.find((r) => r.year === year)?.finishers).toBe(rows);
  });
});
