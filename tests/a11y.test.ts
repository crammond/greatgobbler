import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { chromium, type Browser } from 'playwright';
import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

/*
 * Accessibility scan of the built site with axe-core, in light and dark mode.
 * Scans the existing build: run `npm run build` first, or `npm run test:a11y:build` for both.
 */

const pages = ['/', '/results', '/sponsors'];
const schemes = ['light', 'dark'] as const;

let server: PreviewServer;
let browser: Browser;
let origin: string;

beforeAll(async () => {
  if (!existsSync('build/index.html')) {
    throw new Error('No build to scan: run `npm run build` first, or `npm run test:a11y:build`.');
  }
  server = await preview({ preview: { port: 0 }, logLevel: 'silent' });
  origin = server.resolvedUrls!.local[0].replace(/\/$/, '');
  browser = await chromium.launch();
});

afterAll(async () => {
  await browser?.close();
  await new Promise<void>((resolve) => server?.httpServer.close(() => resolve()));
});

describe('axe', () => {
  for (const scheme of schemes) {
    it.each(pages)(`%s has no WCAG A/AA violations (${scheme})`, async (path) => {
      const context = await browser.newContext({ colorScheme: scheme });
      const page = await context.newPage();
      await page.goto(origin + path, { waitUntil: 'networkidle' });

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      await context.close();

      // List each problem with the elements it was found on, so a failure says what to fix.
      const problems = violations.map((v) => ({
        rule: v.id,
        help: v.help,
        elements: v.nodes.map((n) => n.target.join(' '))
      }));
      expect(problems).toEqual([]);
    });
  }
});
