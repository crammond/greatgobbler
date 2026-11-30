import type { Page } from 'playwright';
import { describe, expect, it } from 'vitest';
import { missing, useSite } from './site.ts';

/* Layout rules at phone and desktop widths, and on both sides of each breakpoint. */

const breakpoints = [560, 640, 720, 820];
const widths = [320, 375, ...breakpoints.flatMap((b) => [b, b + 1]), 1280];
const schemes = ['light', 'dark'] as const;

const site = useSite();

const resize = (page: Page, width: number) => page.setViewportSize({ width, height: 900 });

describe('every page', () => {
  it.each(['/', '/results', '/sponsors', missing])('%s never scrolls sideways', async (path) => {
    const page = await site.open(path);
    const tooWide: number[] = [];
    for (const width of widths) {
      await resize(page, width);
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      if (overflows) tooWide.push(width);
    }
    expect(tooWide).toEqual([]);
  });
});

// Dark mode pads the sponsor logo, which leaves less room for the date and times.
describe.each(schemes)('race-day card (%s)', (colorScheme) => {
  const measure = (page: Page) =>
    page.locator('.raceday').evaluate((card) => {
      const lines = (el: Element) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
      };
      return {
        rows: new Set([...card.children].map((c) => Math.round(c.getBoundingClientRect().top)))
          .size,
        wrapped: [...card.querySelectorAll('b, span')]
          .filter((el) => lines(el) > 1)
          .map((el) => el.textContent),
        // The card hides its overflow, so the page-width check can't see clipped content.
        clipped: card.scrollWidth > card.clientWidth
      };
    });

  it('sits in one row above 820px, with the date and times on one line each', async () => {
    const page = await site.open('/', { colorScheme });
    for (const width of widths.filter((w) => w > 820)) {
      await resize(page, width);
      expect(await measure(page), `${width}px`).toEqual({ rows: 1, wrapped: [], clipped: false });
    }
  });

  it('stacks at 820px and below', async () => {
    const page = await site.open('/', { colorScheme });
    for (const width of widths.filter((w) => w <= 820)) {
      await resize(page, width);
      expect(await measure(page), `${width}px`).toMatchObject({ rows: 3, clipped: false });
    }
  });
});

describe('results chart', () => {
  it('never overlaps its year labels', async () => {
    const page = await site.open('/results');
    for (const width of widths) {
      await resize(page, width);
      const labels = await page.locator('.chart em:visible').evaluateAll((els) =>
        els.map((el) => {
          const { left, right } = el.getBoundingClientRect();
          return { year: el.textContent, left, right };
        })
      );
      expect(labels.length, `labels at ${width}px`).toBeGreaterThan(1);
      const overlapping = labels.filter((l, i) => i > 0 && l.left < labels[i - 1].right);
      expect(overlapping, `${width}px`).toEqual([]);
    }
  });
});

describe('404 page', () => {
  it('puts the art beside the text above 720px, and above it at 720px and below', async () => {
    const page = await site.open(missing);
    const art = page.locator('.error .art');
    const heading = page.getByRole('heading', { level: 1 });
    for (const width of widths) {
      await resize(page, width);
      const artBox = (await art.boundingBox())!;
      const headingBox = (await heading.boundingBox())!;
      if (width > 720) {
        expect(artBox.x, `${width}px`).toBeGreaterThanOrEqual(headingBox.x + headingBox.width);
      } else {
        expect(artBox.y + artBox.height, `${width}px`).toBeLessThanOrEqual(headingBox.y);
      }
    }
  });
});
