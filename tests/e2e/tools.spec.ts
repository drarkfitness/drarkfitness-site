import { test, expect } from '@playwright/test';

test('the tools page lists the five calculators', async ({ page }) => {
  await page.goto('/tools');
  for (const name of ['TDEE calculator', 'BMR calculator', 'Protein calculator', 'BMI with South Asian limits', 'Waist-to-height ratio']) {
    await expect(page.locator('main').getByRole('link', { name })).toHaveCount(1);
  }
});

test('BMI calculator gives the South Asian band and says it is an estimate', async ({ page }) => {
  await page.goto('/tools/bmi');
  await page.getByLabel('Height (cm)').fill('175');
  await page.getByLabel('Weight (kg)').fill('70');
  await page.getByRole('button', { name: 'Calculate' }).click();
  const result = page.locator('[data-result]');
  await expect(result).toContainText('22.86');
  await expect(result).toContainText('healthy range for South Asians');
  await expect(result).toContainText('estimate');
  await expect(result.locator('a[href*="wa.me"]')).toHaveCount(1);
});

test('protein calculator warns about kidney disease', async ({ page }) => {
  await page.goto('/tools/protein');
  await expect(page.locator('main')).toContainText('kidney disease');
});

test('invalid input shows a plain message instead of a result', async ({ page }) => {
  await page.goto('/tools/waist-to-height');
  await page.getByLabel('Waist (cm)').fill('0');
  await page.getByLabel('Height (cm)').fill('170');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await expect(page.locator('.tool [role="alert"]')).toContainText('Waist (cm) must be between');
  await expect(page.locator('[data-result]')).toHaveCount(0);
});

test('an unknown tool is a 404', async ({ page }) => {
  const res = await page.goto('/tools/nope');
  expect(res?.status()).toBe(404);
});
