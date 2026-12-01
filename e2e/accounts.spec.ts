import { expect, test } from '@playwright/test';

import { accountEntry, toast } from './support';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(accountEntry(page, 'EUR ••1001')).toBeVisible();
});

test('creates an account and shows it in the list', async ({ page }) => {
  await page.getByRole('button', { name: 'New account' }).click();
  const dialog = page.getByRole('dialog', { name: 'New account' });
  await dialog.getByLabel('Owner ID').fill('555');
  await dialog.getByLabel('Currency').selectOption('DKK');
  await dialog.getByRole('button', { name: 'Create account' }).click();

  await expect(toast(page)).toHaveText('Account created');
  await expect(dialog).toBeHidden();
  const newAccount = accountEntry(page, 'DKK ••1004');
  await expect(newAccount).toContainText('555');
  await expect(newAccount).toContainText('0,00 DKK');
});

test('rejects an owner ID that is not a whole number', async ({ page }) => {
  await page.getByRole('button', { name: 'New account' }).click();
  const dialog = page.getByRole('dialog', { name: 'New account' });
  const ownerId = dialog.getByLabel('Owner ID');
  await ownerId.fill('12.5');
  await dialog.getByRole('button', { name: 'Create account' }).click();

  await expect(ownerId).toHaveAccessibleDescription('Owner ID must be a whole number.');
  await expect(ownerId).toHaveAttribute('aria-invalid', 'true');
  await expect(ownerId).toBeFocused();
  await expect(dialog).toBeVisible();
});
