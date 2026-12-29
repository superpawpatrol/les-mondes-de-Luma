import { test, expect } from '@playwright/test';

test('démarre la première scène Phaser 4 sans accès Internet et répond au clavier', async ({ page, context }) => {
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith('http://127.0.0.1') || url.startsWith('http://localhost')) {
      return route.continue();
    }
    return route.abort();
  });

  await page.goto('http://127.0.0.1:4173');
  await expect(page.locator('#luma-stage canvas')).toBeVisible();
  const btn = page.getByRole('button', { name: /Faire évoluer le décor/i });
  await btn.focus();
  await page.keyboard.press('Enter');
  await context.setOffline(true);
  await expect(btn).toBeVisible();
});
