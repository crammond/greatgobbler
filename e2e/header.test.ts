import { describe, expect, it } from 'vitest';
import { desktop, phone, useSite } from './site.ts';

const site = useSite();

describe('phone menu', () => {
  async function openMenu() {
    const page = await site.open('/', { viewport: phone });
    const button = page.getByRole('button', { name: 'Menu' });
    const menu = page.locator('#nav-links');
    expect(await menu.isVisible()).toBe(false);
    await button.click();
    await menu.waitFor({ state: 'visible' });
    expect(await button.getAttribute('aria-expanded')).toBe('true');
    return { page, button, menu };
  }

  it('closes after following a link', async () => {
    const { page, button, menu } = await openMenu();
    await menu.getByRole('link', { name: 'Results' }).click();
    await page.waitForURL('**/results');
    await menu.waitFor({ state: 'hidden' });
    expect(await button.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes on Escape and moves focus from a menu link to the button', async () => {
    const { page, button, menu } = await openMenu();
    await menu.getByRole('link', { name: 'Sponsors' }).focus();
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    expect(await button.evaluate((el) => el === document.activeElement)).toBe(true);
  });

  it('closes on Escape without moving focus from elsewhere', async () => {
    const { page, menu } = await openMenu();
    const brand = page.getByRole('banner').getByRole('link', { name: 'Great Gobbler 5K' });
    await brand.focus();
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    expect(await brand.evaluate((el) => el === document.activeElement)).toBe(true);
  });
});

describe('sticky header', () => {
  // Shrinking the header moves the page up, which must not be enough to expand it again.
  it.each([
    ['/', desktop],
    ['/results', desktop],
    ['/', phone],
    ['/results', phone]
  ])('%s shrinks once just past the threshold, without flickering (%o)', async (path, viewport) => {
    const page = await site.open(path, { viewport });
    const changes = await page.locator('header').evaluate(async (header) => {
      const changes: boolean[] = [];
      new MutationObserver(() => changes.push(header.classList.contains('scrolled'))).observe(
        header,
        { attributeFilter: ['class'] }
      );
      const settle = () => new Promise((resolve) => setTimeout(resolve, 600));
      window.scrollTo({ top: 25, behavior: 'instant' });
      await settle();
      window.scrollTo({ top: 0, behavior: 'instant' });
      await settle();
      return changes;
    });
    expect(changes).toEqual([true, false]);
  });
});
