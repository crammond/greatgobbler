import Color from 'colorjs.io';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/*
 * Checks the colour pairs the site uses against WCAG contrast minimums, in both colour
 * schemes. Colours come straight from the palette in layout.css, so changing a token there
 * is enough to fail this test.
 */

type Scheme = 'light' | 'dark';

const css = readFileSync(new URL('../routes/layout.css', import.meta.url), 'utf8');
const root = css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {')));

// Plain colours are the same in both schemes; a token with -light and -dark raw values
// switches between them.
const raw = Object.fromEntries(
  [...root.matchAll(/(--[\w-]+):\s*(#[0-9a-f]+);/gi)].map(([, name, hex]) => [name, hex])
);
const tokens: Record<string, Record<Scheme, string>> = {};
for (const [name, hex] of Object.entries(raw)) {
  tokens[name] = { light: hex, dark: hex };
  const base = name.replace(/-(light|dark)$/, '');
  if (base !== name && raw[`${base}-light`] && raw[`${base}-dark`]) {
    tokens[base] = { light: raw[`${base}-light`], dark: raw[`${base}-dark`] };
  }
}

const color = (ref: string, scheme: Scheme) => {
  if (ref.startsWith('--')) {
    const token = tokens[ref];
    if (!token) throw new Error(`${ref} is not a colour token in layout.css`);
    return token[scheme];
  }
  return ref;
};

/** WCAG 2.2 minimums: 4.5:1 for normal text (1.4.3), 3:1 for UI parts and graphics (1.4.11). */
const TEXT = 4.5;
const NON_TEXT = 3;

const pairs: { what: string; fg: string; bg: string; min: number }[] = [
  // Page and card text
  { what: 'body text on page', fg: '--ink', bg: '--cream', min: TEXT },
  { what: 'body text on cards', fg: '--ink', bg: '--paper', min: TEXT },
  { what: 'muted text on page', fg: '--muted', bg: '--cream', min: TEXT },
  { what: 'muted text on cards', fg: '--muted', bg: '--paper', min: TEXT },
  { what: 'small labels on page', fg: '--accent', bg: '--cream', min: TEXT },
  { what: 'small labels on cards', fg: '--accent', bg: '--paper', min: TEXT },
  { what: 'links on page', fg: '--link', bg: '--cream', min: TEXT },
  { what: 'links on cards', fg: '--link', bg: '--paper', min: TEXT },
  { what: 'button text', fg: '#fff', bg: '--orange', min: TEXT },
  // White presenting-sponsor box, which keeps light-mode text in both schemes
  { what: 'sponsor box text', fg: '--ink-light', bg: '--logo-bg', min: TEXT },
  { what: 'sponsor box muted text', fg: '--muted-light', bg: '--logo-bg', min: TEXT },
  { what: 'sponsor box label', fg: '--accent-light', bg: '--logo-bg', min: TEXT },
  // Green header and hero
  { what: 'header text', fg: '#fff', bg: '--forest', min: TEXT },
  { what: 'header nav links', fg: '--forest-ink', bg: '--forest', min: TEXT },
  { what: 'hero label', fg: '--forest-label', bg: '--forest', min: TEXT },
  { what: 'current-page underline', fg: '--forest-accent', bg: '--forest', min: NON_TEXT },
  // Footer
  { what: 'footer text', fg: '--footer-ink', bg: '--footer', min: TEXT },
  { what: 'footer links', fg: '#fff', bg: '--footer', min: TEXT },
  // Focus rings: orange on the page, white on the dark bands
  { what: 'focus ring on page', fg: '--orange', bg: '--cream', min: NON_TEXT },
  { what: 'focus ring on cards', fg: '--orange', bg: '--paper', min: NON_TEXT },
  { what: 'focus ring on header', fg: '#fff', bg: '--forest', min: NON_TEXT },
  { what: 'focus ring on footer', fg: '#fff', bg: '--footer', min: NON_TEXT },
  // Results chart bars
  { what: 'Great Gobbler bars', fg: '--orange', bg: '--cream', min: NON_TEXT },
  { what: 'alumni race bars', fg: '--navy', bg: '--cream', min: NON_TEXT }
];

describe('palette contrast', () => {
  for (const scheme of ['light', 'dark'] as const) {
    describe(`${scheme} scheme`, () => {
      it.each(pairs)('$what', ({ fg, bg, min }) => {
        const ratio = new Color(color(fg, scheme)).contrast(color(bg, scheme), 'WCAG21');
        expect(ratio).toBeGreaterThanOrEqual(min);
      });
    });
  }

  it('reads the palette from layout.css', () => {
    expect(Object.keys(tokens).length).toBeGreaterThan(10);
  });
});
