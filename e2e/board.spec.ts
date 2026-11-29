import { test, expect } from '@playwright/test';

test.describe('Канбан-доска', () => {
  test('должен фильтровать задачи по поиску', async ({ page }) => {

    await page.goto('/');

    await expect(page.locator('text=Watch a documentary')).toBeVisible();

    await page.fill('input[placeholder="Search..."]', 'Watch');

    await expect(page.locator('text=Watch a documentary')).toBeVisible();

    await expect(page.locator('text=Memorize a poem')).not.toBeVisible();
  });
});