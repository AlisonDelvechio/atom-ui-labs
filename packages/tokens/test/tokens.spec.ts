import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tokens, type AtomToken } from '@alisondelvechio/atom-ui-tokens';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** Reads `name: value` pairs out of text, using a pattern with two groups. */
const pairs = (text: string, pattern: RegExp) =>
  Object.fromEntries([...text.matchAll(pattern)].map(([, name, value]) => [name, value]));

interface ColorValue {
  components: number[];
  hex: string;
}

function findColors(node: unknown): ColorValue[] {
  if (typeof node !== 'object' || node === null) return [];
  if ('hex' in node) return [node as ColorValue];
  return Object.values(node).flatMap(findColors);
}

describe('generated tokens', () => {
  it('writes the same names and values to CSS and JavaScript', () => {
    // The first block has the base tokens. The themes come after it and have their own tests.
    const [base] = read('dist/tokens.css').split('\n}\n');
    expect(pairs(base, /^ {2}(--[\w-]+): (.+);$/gm)).toEqual(tokens);
  });

  it('converts each kind of DTCG value to valid CSS', () => {
    const expected: Partial<Record<AtomToken, string>> = {
      '--atom-color-blue-600': '#2563eb',
      '--atom-space-4': '1rem',
      '--atom-font-family-base': 'system-ui, sans-serif',
      '--atom-font-size-2xl': '1.5rem',
      '--atom-font-weight-semibold': '600',
      '--atom-line-height-normal': '1.5',
      '--atom-radius-md': '8px',
      '--atom-shadow-md': '0px 4px 16px 0px rgb(0% 0% 0% / 0.2)',
      '--atom-duration-normal': '0.2s',
      '--atom-easing-out': 'cubic-bezier(0, 0, 0.2, 1)',
    };
    expect(tokens).toMatchObject(expected);
  });

  it('uses only lowercase names with the atom prefix', () => {
    for (const name of Object.keys(tokens)) {
      expect(name).toMatch(/^--atom(-[a-z0-9]+)+$/);
    }
  });

  it('only accepts existing names in the AtomToken type', () => {
    // @ts-expect-error Checked by `pnpm typecheck`: this token does not exist.
    const unknownToken: AtomToken = '--atom-color-unknown';
    expect(tokens[unknownToken]).toBeUndefined();
  });
});

describe('token sources', () => {
  it('keeps the hex of each color equal to its components', () => {
    const colors = readdirSync(new URL('../src', import.meta.url))
      .filter(file => file.endsWith('.json'))
      .flatMap(file => findColors(JSON.parse(read(`src/${file}`))));
    expect(colors.length).toBeGreaterThan(0);
    for (const { components, hex } of colors) {
      const fromComponents = components.map(value =>
        Math.round(value * 255)
          .toString(16)
          .padStart(2, '0'),
      );
      expect(`#${fromComponents.join('')}`).toBe(hex);
    }
  });
});

describe('README', () => {
  it('documents every token with its current value', () => {
    expect(pairs(read('README.md'), /^\| `(--[\w-]+)` \| `(.+)` \|$/gm)).toEqual(tokens);
  });
});
