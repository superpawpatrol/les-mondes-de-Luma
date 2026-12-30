import { test, expect } from '@playwright/test';

test.describe('J02 • L’atelier des compléments (CE1)', () => {
  test('parcours CE1 complet : stratégies équivalentes, aide illustrée, mode calme et retour carte', async ({
    page,
  }) => {
    await page.goto('/');

    // Basculer sur J02 • Le Royaume des Calculs
    await page.getByRole('button', { name: /J02/i }).click();
    await expect(page.getByText(/L’atelier des compléments/i)).toBeVisible();

    // Étape 1 : Démonstration (38 + 25)
    await page.getByRole('button', { name: /38 \+ 20 \+ 5/i }).click();
    await page.getByRole('button', { name: /VALIDER LA STRATÉGIE/i }).click();

    // Étape 2 : Action — erreur plausible (retenue oubliée = 53) puis stratégie 40 + 23
    await page.getByLabel(/Résultat/i).fill('53');
    await page.getByRole('button', { name: /VALIDER LA STRATÉGIE/i }).click();
    await expect(page.getByRole('status')).toContainText(/retenue/i);

    await page.getByRole('button', { name: /40 \+ 23/i }).click();
    await page.getByLabel(/Résultat/i).fill('63');
    await page.getByRole('button', { name: /VALIDER LA STRATÉGIE/i }).click();

    // Mode calme et version accompagnée
    await page.getByRole('button', { name: /Mode calme/i }).click();
    await page.getByRole('button', { name: /Version accompagnée/i }).click();
    await expect(page.getByText(/Version accompagnée/i)).toBeVisible();

    // Passer une étape librement et revenir à la carte
    await page.getByRole('button', { name: /Passer cette étape/i }).click();
    await page.getByRole('button', { name: /Retour à la carte/i }).click();
  });
});
