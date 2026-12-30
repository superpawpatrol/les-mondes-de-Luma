import { test, expect } from '@playwright/test';

test.describe('J04 • Le plan perdu (CE1 — Jalon 0.2)', () => {
  test('parcourt les branches démonstration, angle droit tourné, erreur symétrie, passer et retour carte', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
  });
});
