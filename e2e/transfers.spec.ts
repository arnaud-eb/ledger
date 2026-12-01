import { expect, test, type Locator } from '@playwright/test';

import {
  accountEntry,
  accountIds,
  sendTransfer,
  toast,
  transferDialog,
  transferEntries,
} from './support';

test(
  'EUR to SEK transfer updates both balances and the history',
  { tag: '@mobile' },
  async ({ page }) => {
    await page.goto('/');
    await expect(accountEntry(page, 'EUR ••1001')).toContainText('12.450,00 €');

    await page.getByRole('button', { name: 'New transfer' }).click();
    const dialog = transferDialog(page);
    await dialog.getByLabel('To', { exact: true }).selectOption(accountIds.sek);
    await dialog.getByLabel('Amount', { exact: true }).fill('500');
    await expect(dialog).toContainText('5.616,00 SEK');
    await expect(dialog).toContainText('1 EUR = 11,2320 SEK');
    await dialog.getByRole('button', { name: 'Send 500,00 €' }).click();

    await expect(toast(page)).toHaveText('500,00 € sent to SEK ••1002');
    await expect(dialog).toBeHidden();
    await expect(accountEntry(page, 'EUR ••1001')).toContainText('11.950,00 €');
    await expect(accountEntry(page, 'SEK ••1002')).toContainText('53.916,00 SEK');

    const transfersLink = page.getByRole('link', { name: 'Transfers' });
    await transfersLink.click();
    await expect(transfersLink).toHaveAttribute('aria-current', 'page');
    await sendTransfer(page, { from: accountIds.sek, to: accountIds.eur, amount: '100' });

    const rows = transferEntries(page);
    await expect(rows).toHaveCount(2);
    await expect(rows.nth(0)).toContainText('SEK ••1002 → EUR ••1001');
    await expect(rows.nth(1)).toContainText('EUR ••1001 → SEK ••1002');
    await expect(rows.nth(1)).toContainText('500,00 €');
    await expect(rows.nth(1)).toContainText('5.616,00 SEK');

    await page.reload();
    await expect(transfersLink).toHaveAttribute('aria-current', 'page');
  },
);

test('blocks a transfer above the balance', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New transfer' }).click();
  const dialog = transferDialog(page);
  await dialog.getByLabel('To', { exact: true }).selectOption(accountIds.sek);
  const amount = dialog.getByLabel('Amount', { exact: true });
  await amount.fill('20000');

  await expect(amount).toHaveAccessibleDescription('Not enough money. Available: 12.450,00 €');
  await expect(amount).toHaveAttribute('aria-invalid', 'true');
  await dialog.getByRole('button', { name: 'Send 20.000,00 €' }).click();
  await expect(amount).toBeFocused();
  await expect(dialog).toBeVisible();
});

test('reads the thousands separator of the locale', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New transfer' }).click();
  const dialog = transferDialog(page);
  await dialog.getByLabel('To', { exact: true }).selectOption(accountIds.sek);
  const amount = dialog.getByLabel('Amount', { exact: true });
  await amount.fill('1.000,50');
  await expect(dialog.getByRole('button', { name: 'Send 1.000,50 €' })).toBeVisible();
  await amount.fill('1.000');
  await dialog.getByRole('button', { name: 'Send 1.000,00 €' }).click();

  await expect(toast(page)).toHaveText('1.000,00 € sent to SEK ••1002');
  await expect(accountEntry(page, 'EUR ••1001')).toContainText('11.450,00 €');
});

test('locks the form while sending and refocuses the amount when the server refuses', async ({
  page,
}) => {
  await page.goto('/');
  await page.evaluate(() => {
    const realFetch = window.fetch;
    window.fetch = async (input, init) => {
      if (init?.method !== 'POST') return realFetch(input, init);
      await new Promise((resolve) => setTimeout(resolve, 500));
      return Response.json({ code: 'INSUFFICIENT_FUNDS' }, { status: 422 });
    };
  });
  await page.getByRole('button', { name: 'New transfer' }).click();
  const dialog = transferDialog(page);
  const from = dialog.getByLabel('From', { exact: true });
  const to = dialog.getByLabel('To', { exact: true });
  const amount = dialog.getByLabel('Amount', { exact: true });
  await to.selectOption(accountIds.sek);
  await amount.fill('500');
  await dialog.getByRole('button', { name: 'Send 500,00 €' }).click();

  for (const field of [from, to, amount]) await expect(field).toBeDisabled();
  await expect(dialog.getByRole('alert')).toHaveText('Not enough money.');
  for (const field of [from, to, amount]) await expect(field).toBeEnabled();
  await expect(amount).toBeFocused();
  await expect(amount).toHaveValue('500');
});

test('sends a transfer using only the keyboard', async ({ page }) => {
  await page.goto('/');
  await expect(accountEntry(page, 'EUR ••1001')).toBeVisible();
  const newTransfer = page.getByRole('button', { name: 'New transfer' });
  const dialog = transferDialog(page);

  for (let step = 0; step < 4; step++) await page.keyboard.press('Tab');
  await expect(newTransfer).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(dialog.getByLabel('From', { exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  const to = dialog.getByLabel('To', { exact: true });
  await expect(to).toBeFocused();
  await page.keyboard.press('s');
  await expect(to).toHaveValue(accountIds.sek);
  await page.keyboard.press('Tab');
  await page.keyboard.type('250');
  await page.keyboard.press('Enter');

  await expect(toast(page)).toHaveText('250,00 € sent to SEK ••1002');
  await expect(dialog).toBeHidden();
  await expect(newTransfer).toBeFocused();
  await expect(accountEntry(page, 'EUR ••1001')).toContainText('12.200,00 €');
});

type Rect = { x: number; y: number; width: number; height: number };

async function textRect(locator: Locator): Promise<Rect> {
  return locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const { x, y, width, height } = range.getBoundingClientRect();
    return { x, y, width, height };
  });
}

async function elementRect(locator: Locator): Promise<Rect> {
  return locator.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  });
}

function isInsideHorizontally(inner: Rect, outer: Rect) {
  return inner.x >= outer.x && inner.x + inner.width <= outer.x + outer.width;
}

function rectsOverlap(a: Rect, b: Rect) {
  return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
}

test.describe('on a 320 px phone', { tag: '@mobile-only' }, () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('transfer title and amounts stay inside the row without overlapping', async ({ page }) => {
    await page.goto('/transfers/');
    await sendTransfer(page, { to: accountIds.sek, amount: '12000' });

    const row = transferEntries(page).first();
    const rowRect = await elementRect(row);
    const title = await textRect(row.getByText('EUR ••1001 → SEK ••1002'));
    expect(isInsideHorizontally(title, rowRect), 'title fits the row').toBe(true);
    for (const amount of ['12.000,00 €', '134.784,00 SEK']) {
      const amountRect = await textRect(row.getByText(amount, { exact: true }));
      expect(isInsideHorizontally(amountRect, rowRect), `${amount} fits the row`).toBe(true);
      expect(rectsOverlap(title, amountRect), `title overlaps ${amount}`).toBe(false);
    }
  });
});

test('reopening the dialog while it closes still shows the sent toast', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New transfer' }).click();
  const dialog = transferDialog(page);
  await dialog.getByLabel('To', { exact: true }).selectOption(accountIds.sek);
  await dialog.getByLabel('Amount', { exact: true }).fill('500');
  await dialog.getByRole('button', { name: 'Send 500,00 €' }).click();

  const reopenedWhileClosing = await page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        function reopenWhenFocusReturns() {
          const focused = document.activeElement;
          if (focused instanceof HTMLButtonElement && focused.textContent === 'New transfer') {
            const isClosing = document.querySelector('[role="dialog"]') !== null;
            focused.click();
            resolve(isClosing);
          } else {
            requestAnimationFrame(reopenWhenFocusReturns);
          }
        }
        reopenWhenFocusReturns();
      }),
  );
  expect(reopenedWhileClosing).toBe(true);

  const toastBehindOpenDialog = page
    .getByRole('status', { includeHidden: true })
    .filter({ hasNotText: 'Loading' });
  await expect(toastBehindOpenDialog).toHaveText('500,00 € sent to SEK ••1002');
});
