import { getCart, getCartTotal } from './cart';
import { products, type Product } from './inventory';
import { addMoney, getBalance } from './paymentProcessor';
import { addItemToCart, completePurchase, refundMoney, resetMachine } from './vendingMachine';

export function renderMachine(): void {
  let el = document.getElementById('machine-container')!;

  el.innerHTML = `
    <div class="bg-white rounded-lg shadow-2xl overflow-hidden">
      <!-- Display -->
      <div class="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <h1 class="text-3xl font-bold mb-4">🤖 Vending Machine</h1>
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div class="bg-white/20 p-4 rounded-lg backdrop-blur">
            <p class="text-sm opacity-80">Balance</p>
            <p class="text-2xl font-bold">$${getBalance().toFixed(2)}</p>
          </div>
          <div class="bg-white/20 p-4 rounded-lg backdrop-blur">
            <p class="text-sm opacity-80">Total</p>
            <p class="text-2xl font-bold">$${getCartTotal().toFixed(2)}</p>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="p-6">
        <h2 class="text-xl font-bold mb-4">Select Items</h2>
        <div class="grid grid-cols-2 gap-3 mb-6">
          ${products.map((product) => renderProductButton(product)).join('')}
        </div>

        <!-- Money Input -->
        <div class="mb-6 border-t pt-6">
          <h3 class="font-bold mb-3">Insert Money</h3>
          <div class="grid grid-cols-4 gap-2 mb-4">
            <button class="btn-money" data-amount="1">$1</button>
            <button class="btn-money" data-amount="0.25">25¢</button>
            <button class="btn-money" data-amount="0.10">10¢</button>
            <button class="btn-money" data-amount="0.05">5¢</button>
          </div>
        </div>

        <!-- Cart Display -->
        ${renderCartDisplay()}

        <!-- Action Buttons -->
        <div class="grid grid-cols-3 gap-2">
          <button id="purchase-btn" class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded">
            Purchase
          </button>
          <button id="refund-btn" class="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 rounded">
            Refund
          </button>
          <button id="clear-btn" class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded">
            Clear
          </button>
        </div>

        <div id="message" class="mt-4 p-3 rounded text-center font-semibold" style="display: none;"></div>
      </div>
    </div>
  `;

  attachEventListeners();
}

function renderProductButton(product: Product): string {
  return `
    <button class="btn-product p-3 bg-gray-100 hover:bg-blue-100 rounded-lg transition" data-id="${product.id}">
      <div class="text-3xl mb-1">${product.emoji}</div>
      <div class="text-xs font-semibold">${product.name}</div>
      <div class="text-xs text-gray-600">$${product.price.toFixed(2)}</div>
      <div class="text-xs text-gray-500">Stock: ${product.stock}</div>
    </button>
  `;
}

function renderCartDisplay(): string {
  let items = getCart();
  if (items.length === 0) {
    return '<div class="mb-6 p-4 bg-gray-100 rounded text-center text-gray-500">Cart is empty</div>';
  }
  return `
    <div class="mb-6 border-t pt-4">
      <h3 class="font-bold mb-2">Cart (${items.length} items)</h3>
      <div class="bg-gray-50 rounded p-3 space-y-2">
        ${items
          .map(
            (x) => `
          <div class="flex justify-between items-center text-sm">
            <span>${x.emoji} ${x.name} × ${x.quantity}</span>
            <span>$${(x.price * x.quantity).toFixed(2)}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function attachEventListeners(): void {
  document.querySelectorAll('.btn-product').forEach((button) => {
    button.addEventListener('click', (event) => {
      let id = parseInt((event.currentTarget as HTMLElement).dataset.id!);
      let res = addItemToCart(id);
      renderMachine();
      notify(res.message, res.success);
    });
  });

  document.querySelectorAll('.btn-money').forEach((button) => {
    button.addEventListener('click', (event) => {
      addMoney(parseFloat((event.currentTarget as HTMLElement).dataset.amount!));
      renderMachine();
    });
  });

  let purchaseButton = document.getElementById('purchase-btn')!;
  let refundButton = document.getElementById('refund-btn')!;
  let clearButton = document.getElementById('clear-btn')!;

  purchaseButton.addEventListener('click', () => {
    let outcome = completePurchase();
    renderMachine();
    notify(outcome.message, outcome.success);
  });

  refundButton.addEventListener('click', () => {
    let amount = refundMoney();
    renderMachine();
    notify(`Refunded: $${amount.toFixed(2)}`, true);
  });

  clearButton.addEventListener('click', () => {
    resetMachine();
    renderMachine();
  });
}

function notify(msg: string, ok = false): void {
  let div = document.getElementById('message')!;
  div.textContent = msg;
  div.style.display = 'block';
  div.className = ok
    ? 'mt-4 p-3 rounded text-center font-semibold bg-green-100 text-green-800'
    : 'mt-4 p-3 rounded text-center font-semibold bg-red-100 text-red-800';
  setTimeout(() => {
    div.style.display = 'none';
  }, 3000);
}
