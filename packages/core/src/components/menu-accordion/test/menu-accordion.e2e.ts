import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('menu-accordion', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<menu-accordion></menu-accordion>');

    await expect(page.locator('menu-accordion')).toContainClass('hydrated');
  });
});
