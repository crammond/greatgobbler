import { describe, expect, it } from 'vitest';
import { sponsors, supportingSponsors } from './sponsors.ts';

describe('sponsors', () => {
  it('has exactly one presenting sponsor', () => {
    expect(sponsors.filter((s) => s.presenting)).toHaveLength(1);
  });

  it('lists each sponsor once', () => {
    const names = sponsors.map((s) => s.name);
    expect(names).toEqual([...new Set(names)]);
  });

  it.each(sponsors)('$name has a valid link', ({ href }) => {
    expect(href).toMatch(/^https?:\/\//);
    expect(URL.canParse(href), href).toBe(true);
  });

  // Without an aspect, logoWidth assumes 2:1 and the logo can come out the wrong size.
  it.each(supportingSponsors)('$name has its logo proportions set', ({ aspect }) => {
    expect(aspect).toBeGreaterThan(0);
  });
});
