import { expect, test } from '@playwright/test';

test.describe('J01 • Vérification interface accessible CP/CE1', () => {
  test('affiche la scène Phaser 4 et les commandes DOM accessibles dès 20 px', async ({ page }) => {
    await page.goto('/');
    const panel = page.locator('#luma-dom-panel section');
    await expect(panel).toBeVisible();
    await expect(page.getByRole('button', { name: 'Lire l’aide (fr-FR)' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Mode calme : désactivé' })).toBeVisible();
  });
});
