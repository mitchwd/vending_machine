import { expect, test } from 'vitest';
import { page } from 'vitest/browser';

import { clearCart } from '../src/cart';
import { products } from '../src/inventory';
import { resetBalance } from '../src/paymentProcessor';
import { renderMachine } from '../src/ui';

const initialStocks = {
  1: 10, // Soda
  2: 8, // Chips
  3: 15, // Candy
  4: 5, // Cookies
  5: 20, // Water
};

function resetInventory() {
  products.forEach((product) => {
    product.stock = initialStocks[product.id as keyof typeof initialStocks] || 0;
  });
}

beforeEach(async () => {
  document.body.innerHTML = `<div id="machine-container"></div>`;
  clearCart();
  resetBalance();
  resetInventory();
  renderMachine();
});

test('shows a vending machine', () => {
  const title = document.body.textContent?.includes('🤖 Vending Machine');
  expect(title).toBeTruthy();
});

test('shows a balance', async () => {
  const balanceDiv = page.getByTestId('balance-display');
  await expect(balanceDiv).toBeInTheDocument();
  await expect(balanceDiv.getByText('Balance')).toBeInTheDocument();
  await expect(balanceDiv.getByText('$0.00')).toBeInTheDocument();
});

test('shows a total', async () => {
  const totalDiv = page.getByTestId('total-display');
  await expect(totalDiv).toBeInTheDocument();
  await expect(totalDiv.getByText('Total')).toBeInTheDocument();
  await expect(totalDiv.getByText('$0.00')).toBeInTheDocument();
});

test('can purchase an item', async () => {
  await page.getByRole('button', { name: 'Candy' }).click();
  await page.getByRole('button', { name: '$1', exact: true }).click();

  const cartDisplay = await page.getByTestId('cart-display');
  await expect(cartDisplay).toBeVisible();
  await expect(cartDisplay.getByText('Cart (1 items)')).toBeInTheDocument();
  await expect(cartDisplay.getByText('Candy × 1')).toBeInTheDocument();

  await page.getByRole('button', { name: 'Purchase' }).click();

  await expect(page.getByText('✓ Thank you for your purchase!')).toBeInTheDocument();
});

test('cannot purchase an item without inserting money', async () => {
  await page.getByRole('button', { name: 'Candy' }).click();

  const cartDisplay = await page.getByTestId('cart-display');
  await expect(cartDisplay).toBeVisible();
  await expect(cartDisplay.getByText('Cart (1 items)')).toBeInTheDocument();
  await expect(cartDisplay.getByText('Candy × 1')).toBeInTheDocument();

  await page.getByRole('button', { name: 'Purchase' }).click();

  await expect(page.getByText('Need $0.75 more')).toBeInTheDocument();
});

test('cannot purchase an item with insufficient money', async () => {
  await page.getByRole('button', { name: 'Candy' }).click();
  await page.getByRole('button', { name: '10¢', exact: true }).click();

  const cartDisplay = await page.getByTestId('cart-display');
  await expect(cartDisplay).toBeVisible();
  await expect(cartDisplay.getByText('Cart (1 items)')).toBeInTheDocument();
  await expect(cartDisplay.getByText('Candy × 1')).toBeInTheDocument();

  await page.getByRole('button', { name: 'Purchase' }).click();

  await expect(page.getByText('Need $0.65 more')).toBeInTheDocument();
});

test('can refund unused money', async () => {
  await page.getByRole('button', { name: 'Soda' }).click();
  await page.getByRole('button', { name: '$1', exact: true }).click();
  await page.getByRole('button', { name: '$1', exact: true }).click();

  const cartDisplay = await page.getByTestId('cart-display');
  await expect(cartDisplay).toBeVisible();
  await expect(cartDisplay.getByText('Cart (1 items)')).toBeInTheDocument();
  await expect(cartDisplay.getByText('Soda × 1')).toBeInTheDocument();

  await page.getByRole('button', { name: 'Purchase' }).click();

  await expect(page.getByText('✓ Thank you for your purchase!')).toBeInTheDocument();

  const balanceDiv = page.getByTestId('balance-display');
  await expect(balanceDiv).toBeInTheDocument();
  await expect(balanceDiv.getByText('Balance')).toBeInTheDocument();
  await expect(balanceDiv.getByText('$0.50')).toBeInTheDocument();

  await page.getByRole('button', { name: 'Refund' }).click();
  await expect(page.getByText('Refunded: $0.50')).toBeInTheDocument();

  const newBalanceDiv = page.getByTestId('balance-display');
  await expect(newBalanceDiv).toBeInTheDocument();
  await expect(newBalanceDiv.getByText('Balance')).toBeInTheDocument();
  await expect(newBalanceDiv.getByText('$0.00')).toBeInTheDocument();
});

test('stock is reduced after purchase', async () => {
  let sodaButton = await page.getByRole('button', { name: 'Soda' });
  await expect(sodaButton.getByText('Stock: 10')).toBeInTheDocument();

  await sodaButton.click();
  await page.getByRole('button', { name: '$1', exact: true }).click();
  await page.getByRole('button', { name: '$1', exact: true }).click();

  await page.getByRole('button', { name: 'Purchase' }).click();
  await expect(page.getByText('✓ Thank you for your purchase!')).toBeInTheDocument();

  sodaButton = await page.getByRole('button', { name: 'Soda' });
  await expect(sodaButton.getByText('Stock: 9')).toBeInTheDocument();
});
