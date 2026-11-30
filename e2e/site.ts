import { existsSync } from 'node:fs';
import {
  chromium,
  type Browser,
  type BrowserContext,
  type BrowserContextOptions
} from 'playwright';
import { preview, type PreviewServer } from 'vite';
import { afterAll, afterEach, beforeAll } from 'vitest';

export const desktop = { width: 1280, height: 900 };
export const phone = { width: 375, height: 812 };

/** A path with no page, for testing the 404 page. */
export const missing = '/no-such-page';

/**
 * Serves the existing build and opens its pages in Chromium. Call it once at the top of a test
 * file; each page gets its own context, closed after the test.
 */
export function useSite() {
  let server: PreviewServer;
  let browser: Browser;
  let origin: string;
  const contexts: BrowserContext[] = [];

  beforeAll(async () => {
    if (!existsSync('build/index.html')) {
      throw new Error('No build to test: run `npm run build` first, or `npm run test:e2e:build`.');
    }
    server = await preview({ preview: { port: 0 }, logLevel: 'silent' });
    origin = server.resolvedUrls!.local[0].replace(/\/$/, '');
    browser = await chromium.launch();
  });

  afterEach(async () => {
    await Promise.all(contexts.splice(0).map((context) => context.close()));
  });

  afterAll(async () => {
    await browser?.close();
    await new Promise<void>((resolve) => server?.httpServer.close(() => resolve()));
  });

  return {
    /** Opens a page and waits for it to load. `setup` runs in the page before its own scripts. */
    async open(path: string, options: BrowserContextOptions = {}, setup?: () => void) {
      const context = await browser.newContext({ viewport: desktop, ...options });
      contexts.push(context);
      if (setup) await context.addInitScript(setup);
      const page = await context.newPage();
      await page.goto(origin + path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready.then(() => {}));
      return page;
    }
  };
}
