import type { Page } from 'playwright';
import { describe, expect, it } from 'vitest';
import { useSite } from './site.ts';

const site = useSite();

const choose = (page: Page, name: string) =>
  page.getByRole('group', { name: 'Colour theme' }).getByRole('button', { name }).click();

const state = (page: Page) =>
  page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    pressed: document
      .querySelector('[aria-label="Colour theme"] [aria-pressed="true"]')
      ?.textContent?.trim(),
    background: getComputedStyle(document.body).backgroundColor
  }));

describe('theme toggle', () => {
  it('keeps the choice after a reload and applies it before the body is parsed', async () => {
    const page = await site.open('/', { colorScheme: 'light' }, () => {
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        observer.disconnect();
        Object.assign(window, { themeAtBody: document.documentElement.dataset.theme });
      }).observe(document, { childList: true, subtree: true });
    });
    const before = await state(page);
    await choose(page, 'Dark');
    await page.reload({ waitUntil: 'networkidle' });

    const after = await state(page);
    expect(after).toMatchObject({ theme: 'dark', pressed: 'Dark' });
    expect(after.background).not.toBe(before.background);
    expect(await page.evaluate(() => Reflect.get(window, 'themeAtBody'))).toBe('dark');
  });

  it('goes back to the system setting and forgets the choice', async () => {
    const page = await site.open('/', { colorScheme: 'light' });
    const before = await state(page);
    await choose(page, 'Dark');
    await choose(page, 'System');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();

    await page.reload({ waitUntil: 'networkidle' });
    expect(await state(page)).toEqual({ ...before, theme: undefined, pressed: 'System' });
  });

  it('still works for the visit when storage is blocked', async () => {
    const page = await site.open('/', { colorScheme: 'light' }, () => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('Blocked', 'SecurityError');
        }
      });
    });
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));
    const before = await state(page);
    await choose(page, 'Dark');

    const after = await state(page);
    expect(after).toMatchObject({ theme: 'dark', pressed: 'Dark' });
    expect(after.background).not.toBe(before.background);
    expect(errors).toEqual([]);
  });
});
