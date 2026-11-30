import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { links } from '#lib/race.ts';

/* Old pages must forward from their built HTML, so they work without JavaScript. */

it.each([
  ['registration', links.events],
  ['faq', links.faq],
  ['course-information', links.courseMap],
  ['awards', links.awards],
  ['volunteer', links.volunteer],
  ['donations', links.donate]
])('/%s forwards to %s', (path, href) => {
  const html = readFileSync(`build/${path}.html`, 'utf8');
  expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${href}"`);
  expect(html).toContain(`<link rel="canonical" href="${href}"`);
});
