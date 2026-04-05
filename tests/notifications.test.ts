import { expect, test } from 'vitest';
import { page } from 'vitest/browser';

import { showNotification } from '../src/notification';

beforeEach(() => {
  document.body.innerHTML = `<div id="message" data-testid="notification" style="display:none;"></div>`;
});

test('displays a success notification', async () => {
  showNotification('Purchase successful!', true);

  const notification = await page.getByTestId('notification');
  await expect(notification).toBeVisible();
  await expect(notification).toHaveClass('bg-green-100');
  await expect(notification.getByText('Purchase successful!')).toBeInTheDocument();
});

test('displays an error notification', async () => {
  showNotification('Purchase failed', false);

  const notification = await page.getByTestId('notification');
  await expect(notification).toBeVisible();
  await expect(notification).toHaveClass('bg-red-100');
  await expect(notification.getByText('Purchase failed')).toBeInTheDocument();
});

test('hides notification after timeout', async () => {
  showNotification('This will disappear', true);

  const notification = await page.getByTestId('notification');
  await expect(notification).toBeVisible();
  await new Promise((r) => setTimeout(r, 3100)); // Wait for timeout to expire
  await expect(notification).not.toBeVisible();
});
