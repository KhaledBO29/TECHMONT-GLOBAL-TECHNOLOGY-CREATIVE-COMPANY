import { expect, test } from '@playwright/test';
test('navigates corporate pages and changes language', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('We build');
  await page.getByRole('button', { name: 'Switch language' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Construimos');
  await page.getByRole('link', { name: 'Ingeniería', exact: true }).first().click();
  await expect(page).toHaveURL(/engineering/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tecnología');
});

test('contact form reports invalid input', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: /Send message/ }).click();
  await expect(page.getByRole('status')).toContainText('Please complete');
});
