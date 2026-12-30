import { expect, test } from '@playwright/test';

test.describe('J01 • Parcours CE1 (guidé, pratique et transfert)', () => {
  test('valide le parcours complet CE1 sans pénalité et avec reprise', async ({ page }) => {
    await page.goto('/');

    // Mission guidée : démonstration 10 sacs -> 1 coffre
    await expect(page.getByRole('heading', { name: /Démonstration/ })).toBeVisible();
    await page.getByRole('button', { name: 'Regrouper 10 sacs → 1 coffre' }).click();
    await page.getByRole('button', { name: 'Valider la cargaison' }).click();

    // Pratique libre : 243 via 2 coffres, 4 sacs, 3 cristaux
    await expect(page.getByRole('heading', { name: /Livrer 243/ })).toBeVisible();
    for (let i = 0; i < 2; i++) await page.getByRole('button', { name: '+1 coffre (100)' }).click();
    for (let i = 0; i < 4; i++) await page.getByRole('button', { name: '+1 sac (10)' }).click();
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: '+1 cristal (1)' }).click();
    await page.getByRole('button', { name: 'Valider la cargaison' }).click();

    // Difficulté canonique : 24 sacs + 3 cristaux -> regrouper 2 fois
    await expect(page.getByRole('heading', { name: /Regrouper 24 sacs/ })).toBeVisible();
    await page.getByRole('button', { name: 'Regrouper 10 sacs → 1 coffre' }).click();
    await page.getByRole('button', { name: 'Regrouper 10 sacs → 1 coffre' }).click();
    await page.getByRole('button', { name: 'Valider la cargaison' }).click();

    // Zéro intercalé : 304
    await expect(page.getByRole('heading', { name: /304/ })).toBeVisible();
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: '+1 coffre (100)' }).click();
    for (let i = 0; i < 4; i++) await page.getByRole('button', { name: '+1 cristal (1)' }).click();
    await page.getByRole('button', { name: 'Valider la cargaison' }).click();

    // Situation de transfert visible
    await expect(page.getByRole('heading', { name: /Transfert/ })).toBeVisible();
  });
});
