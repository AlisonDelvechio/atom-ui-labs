import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('atom-alert', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<atom-alert></atom-alert>');

    await expect(page.locator('atom-alert')).toContainClass('hydrated');
  });
});
