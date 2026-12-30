import { expect, test } from '@playwright/test';

test.describe('J01 • Un coffre, dix sacs (CE1)', () => {
  test('parcourt démonstration, action libre, difficulté canonique, zéro intercalé, aide, pause et reprise', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Démonstration : 10 sacs -> 1 coffre
    await expect(page.getByRole('heading', { name: /Démonstration/ })).toBeVisible();
    await page.getByRole('button', { name: 'Regrouper 10 sacs → 1 coffre' }).click();
    await page.getByRole('button', { name: 'Valider la cargaison' }).click();

    // 2. Action libre : 243 (accepte 2 coffres, 4 sacs, 3 cristaux ou 24 sacs, 3 cristaux)
    await expect(page.getByRole('heading', { name: /Livrer 243/ })).toBeVisible();
    await page.getByRole('button', { name: 'Aide illustrée' }).click();
    await expect(page.getByText(/Aide illustrée :/)).toBeVisible();
    await page.getByRole('button', { name: 'Version accompagnée' }).click();
    await expect(page.getByText(/Pratique réelle accompagnée :/)).toBeVisible();

    // Pause puis reprise
    await page.getByRole('button', { name: 'Pause' }).click();
    await expect(page.getByText(/Séance en pause/)).toBeVisible();
    await page.getByRole('button', { name: 'Reprendre la mission' }).click();

    // Passer sans pénalité
    await page.getByRole('button', { name: 'Passer cette étape' }).click();
    await expect(page.getByRole('heading', { name: /Regrouper 24 sacs/ })).toBeVisible();

    // Retour à la carte / Sortir
    await page.getByRole('button', { name: 'Retour à la carte / Sortir' }).click();
    await expect(page.getByText(/Retour libre à la carte/)).toBeVisible();
  });
});
