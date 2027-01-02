import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  themes,
  tokens,
  type AtomTheme,
  type AtomThemeToken,
} from '@alisondelvechio/atom-ui-tokens';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** WCAG 2.2 minimums: 1.4.3 for text, 1.4.11 for controls, icons and focus. */
const TEXT = 4.5;
const NON_TEXT = 3;

type Pair = [foreground: AtomThemeToken, background: AtomThemeToken, minimum: number];

const pairsOn = (
  backgrounds: AtomThemeToken[],
  foregrounds: AtomThemeToken[],
  minimum: number,
): Pair[] =>
  backgrounds.flatMap(background =>
    foregrounds.map((foreground): Pair => [foreground, background, minimum]),
  );

const neutral: AtomThemeToken[] = [
  '--atom-color-background',
  '--atom-color-surface',
  '--atom-color-surface-muted',
];

const statusPairs = (['success', 'error', 'warning', 'info'] as const).flatMap(status => [
  ...pairsOn([`--atom-color-${status}-surface`, ...neutral], [`--atom-color-${status}-text`], TEXT),
  ...pairsOn(
    [`--atom-color-${status}-surface`, ...neutral],
    [`--atom-color-${status}-border`],
    NON_TEXT,
  ),
  ...pairsOn([`--atom-color-${status}-surface`], ['--atom-color-text'], TEXT),
  ...pairsOn([`--atom-color-${status}-surface`], ['--atom-color-focus-ring'], NON_TEXT),
]);

const pairs: Pair[] = [
  ...pairsOn(neutral, ['--atom-color-text', '--atom-color-text-muted'], TEXT),
  ...pairsOn(
    neutral,
    [
      '--atom-color-border-strong',
      '--atom-color-focus-ring',
      '--atom-color-primary',
      '--atom-color-primary-hover',
      '--atom-color-secondary',
      '--atom-color-secondary-hover',
    ],
    NON_TEXT,
  ),
  ...pairsOn(
    ['--atom-color-primary', '--atom-color-primary-hover'],
    ['--atom-color-on-primary'],
    TEXT,
  ),
  ...pairsOn(
    ['--atom-color-secondary', '--atom-color-secondary-hover'],
    ['--atom-color-on-secondary'],
    TEXT,
  ),
  ...statusPairs,
];

/** Decorative, so WCAG sets no minimum. Controls use border-strong. */
const withoutMinimum: AtomThemeToken[] = ['--atom-color-border'];

function luminance(hex: string) {
  const [red, green, blue] = [1, 3, 5]
    .map(start => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map(value => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('contrast formula', () => {
  it('matches known WCAG values', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#ffffff', '#ffffff')).toBe(1);
    // The best-known edge cases: #767676 passes AA on white and #777777 does not.
    expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
});

describe.each(['light', 'dark'] satisfies AtomTheme[])('%s theme', name => {
  const theme = themes[name];

  it.each(pairs)('keeps %s on %s at %d:1 or more', (foreground, background, minimum) => {
    expect(contrast(theme[foreground], theme[background])).toBeGreaterThanOrEqual(minimum);
  });

  it('only uses colors from the base palette', () => {
    const palette = Object.values(tokens);
    for (const color of Object.values(theme)) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/);
      expect(palette).toContain(color);
    }
  });
});

describe('themes', () => {
  it('define the same tokens', () => {
    expect(Object.keys(themes.dark)).toEqual(Object.keys(themes.light));
  });

  it('do not replace a base token', () => {
    expect(Object.keys(themes.light).filter(name => name in tokens)).toEqual([]);
  });

  it('have a contrast check for every color', () => {
    const checked = new Set([...pairs.flatMap(([first, second]) => [first, second])]);
    const unchecked = Object.keys(themes.light).filter(
      name => !checked.has(name as AtomThemeToken),
    );
    expect(unchecked).toEqual(withoutMinimum);
  });

  it('are documented in the README with their current base colors', () => {
    const nameOf = (value: string) =>
      Object.entries(tokens)
        .find(([name, color]) => name.startsWith('--atom-color-') && color === value)?.[0]
        .replace('--atom-color-', '');
    const rows = [
      ...read('README.md').matchAll(/^\| `(--[\w-]+)` \| `([\w-]+)` \| `([\w-]+)` \| .+ \|$/gm),
    ].map(([, name, light, dark]) => [name, light, dark]);
    const expected = (Object.keys(themes.light) as AtomThemeToken[]).map(name => [
      name,
      nameOf(themes.light[name]),
      nameOf(themes.dark[name]),
    ]);
    expect(rows).toEqual(expected);
  });
});
