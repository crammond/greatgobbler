import AxeBuilder from '@axe-core/playwright';
import type { Page } from 'playwright';
import { describe, expect, it } from 'vitest';
import { desktop, missing, phone, useSite } from './site.ts';

/* Accessibility scan with axe-core, in light and dark mode at desktop and phone widths. */

const site = useSite();

async function scan(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  // List each problem with the elements it was found on, so a failure says what to fix.
  return violations
    .map((v) => ({
      rule: v.id,
      help: v.help,
      elements: v.nodes
        .filter((n) => !(v.id === 'target-size' && isChartBar(n.html)))
        .map((n) => n.target.join(' '))
    }))
    .filter((v) => v.elements.length > 0);
}

/*
 * The chart's bars are narrower than 24px on phones. WCAG 2.5.8 allows that because the tables
 * below link to the same results (its "Equivalent" exception), which axe can't tell. The last
 * test checks that those links are there.
 */
const isChartBar = (html: string) => /^<a class="bar\b/.test(html);

describe.each(['light', 'dark'] as const)('axe (%s)', (colorScheme) => {
  describe.each([
    ['desktop', desktop],
    ['phone', phone]
  ])('%s', (_, viewport) => {
    it.each(['/', '/results', '/sponsors', missing])(
      '%s has no WCAG A/AA violations',
      async (path) => {
        const page = await site.open(path, { colorScheme, viewport });
        expect(await scan(page)).toEqual([]);
      }
    );
  });

  it('the open phone menu has no WCAG A/AA violations', async () => {
    const page = await site.open('/', { colorScheme, viewport: phone });
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#nav-links').waitFor({ state: 'visible' });
    expect(await scan(page)).toEqual([]);
  });
});

it('every bar in the results chart has the same link in the tables', async () => {
  const page = await site.open('/results', { viewport: phone });
  const hrefs = (selector: string) =>
    page.locator(selector).evaluateAll((els) => els.map((el) => el.getAttribute('href')).sort());
  const bars = await hrefs('.bar');
  expect(bars.length).toBeGreaterThan(0);
  expect(await hrefs('td a')).toEqual(bars);
});
