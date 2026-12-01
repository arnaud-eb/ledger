import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const accountIds = { eur: '10001001', sek: '10001002', gbp: '10001003' };

export function listEntries(page: Page) {
  return page.getByRole('row').or(page.getByRole('listitem'));
}

export function accountEntry(page: Page, label: string) {
  return listEntries(page).filter({ hasText: label });
}

export function transferEntries(page: Page) {
  return listEntries(page).filter({ hasText: '→' });
}

export function transferDialog(page: Page) {
  return page.getByRole('dialog', { name: 'New transfer' });
}

export function toast(page: Page) {
  return page.getByRole('status').filter({ hasNotText: 'Loading' });
}

type TransferInput = { from?: string; to: string; amount: string };

export async function sendTransfer(page: Page, { from, to, amount }: TransferInput) {
  await page.getByRole('button', { name: 'New transfer' }).click();
  const dialog = transferDialog(page);
  if (from) await dialog.getByLabel('From', { exact: true }).selectOption(from);
  await dialog.getByLabel('To', { exact: true }).selectOption(to);
  await dialog.getByLabel('Amount', { exact: true }).fill(amount);
  await dialog.getByRole('button', { name: /^Send / }).click();
  await expect(dialog).toBeHidden();
}

export async function expectNoAxeViolations(page: Page) {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        (animation) => !(animation instanceof CSSTransition) || animation.playState !== 'running',
      ),
  );
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const violations = results.violations.map(({ id, nodes }) => ({
    id,
    targets: nodes.map((node) => node.target.join(' ')),
  }));
  expect(violations).toEqual([]);
}
