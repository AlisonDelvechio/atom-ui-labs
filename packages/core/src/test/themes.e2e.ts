import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, type Locator } from '@playwright/test';
import { test } from '@stencil/playwright';

const css = readFileSync(
  createRequire(__filename).resolve('@alisondelvechio/atom-ui-tokens/tokens.css'),
  'utf8',
);

// --atom-color-surface in each theme: white and gray-900.
const LIGHT = 'rgb(255, 255, 255)';
const DARK = 'rgb(17, 24, 39)';

const expectTheme = async (box: Locator, theme: 'light' | 'dark') => {
  await expect(box).toHaveCSS('background-color', theme === 'dark' ? DARK : LIGHT);
  await expect(box).toHaveCSS('color-scheme', theme);
};

const box = (id: string) => `<div id="${id}" style="background: var(--atom-color-surface)"></div>`;

test.describe('themes', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.setContent(
      `${box('page')}
      <section data-theme="light">${box('light')}</section>
      <section data-theme="dark">${box('dark')}</section>`,
    );
    await page.addStyleTag({ content: css });
  });

  test('follow the system, even when it changes with the page open', async ({ page }) => {
    await expectTheme(page.locator('#page'), 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expectTheme(page.locator('#page'), 'dark');
  });

  for (const system of ['light', 'dark'] as const) {
    test(`let data-theme win over a ${system} system`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      const root = page.locator('html');

      for (const theme of ['light', 'dark'] as const) {
        await root.evaluate((element, value) => element.setAttribute('data-theme', value), theme);
        await expectTheme(page.locator('#page'), theme);
        // A theme set on part of the page also wins over the one on the root.
        await expectTheme(page.locator('#light'), 'light');
        await expectTheme(page.locator('#dark'), 'dark');
      }

      await root.evaluate(element => element.removeAttribute('data-theme'));
      await expectTheme(page.locator('#page'), system);
    });
  }

  test('let an app override a token in both themes', async ({ page }) => {
    await page.addStyleTag({ content: ':root { --atom-color-surface: rgb(1, 2, 3); }' });

    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await expect(page.locator('#page')).toHaveCSS('background-color', 'rgb(1, 2, 3)');
    }
  });

  test('reach the inside of a Shadow DOM', async ({ page }) => {
    await page.locator('#dark').evaluate(element => {
      element.attachShadow({ mode: 'open' }).innerHTML =
        '<p style="background: var(--atom-color-surface)">Text</p>';
    });
    await expectTheme(page.locator('#dark p'), 'dark');
  });
});
