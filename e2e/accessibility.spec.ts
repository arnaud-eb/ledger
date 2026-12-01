import { expect, test } from '@playwright/test';

import {
  accountEntry,
  accountIds,
  expectNoAxeViolations,
  sendTransfer,
  transferDialog,
  transferEntries,
} from './support';

test(
  'accounts page and its dialogs have no axe violations',
  { tag: '@mobile' },
  async ({ page }) => {
    await page.goto('/');
    await expect(accountEntry(page, 'EUR ••1001')).toBeVisible();
    await expectNoAxeViolations(page);

    await page.getByRole('button', { name: 'New account' }).click();
    const accountDialog = page.getByRole('dialog', { name: 'New account' });
    await expect(accountDialog.getByLabel('Owner ID')).toBeFocused();
    await expectNoAxeViolations(page);
    await page.keyboard.press('Escape');
    await expect(accountDialog).toBeHidden();

    await page.getByRole('button', { name: 'New transfer' }).click();
    const dialog = transferDialog(page);
    await dialog.getByLabel('To', { exact: true }).selectOption(accountIds.sek);
    await dialog.getByLabel('Amount', { exact: true }).fill('500');
    await expect(dialog).toContainText('Recipient gets');
    await expectNoAxeViolations(page);
  },
);

test('transfers page has no axe violations', { tag: '@mobile' }, async ({ page }) => {
  await page.goto('/transfers/');
  await expect(page.getByText('No transfers yet.')).toBeVisible();
  await expectNoAxeViolations(page);

  await sendTransfer(page, { to: accountIds.sek, amount: '500' });
  await expect(transferEntries(page)).toHaveCount(1);
  await expectNoAxeViolations(page);
});
