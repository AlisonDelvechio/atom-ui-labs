import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('atom-button', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<atom-button></atom-button>');

    await expect(page.locator('atom-button')).toContainClass('hydrated');
  });
});
