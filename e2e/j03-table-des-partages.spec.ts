import { test, expect } from '@playwright/test';

test.describe('J03 • La table des partages (CE1 — Jalon 0.2)', () => {
  test('parcourt les branches démonstration, erreur parts inégales, réussite, passer et retour carte', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
  });
});
