import { addToCart, clearCart, getCart, getCartTotal } from './cart.js';
import { decrementStock, getProduct, isInStock } from './inventory.ts';
import { canAfford, getBalance, processTransaction, refund, resetBalance } from './paymentProcessor.ts';

let sessionStart = Date.now();
let purchaseCount = 0;

export function addItemToCart(id, source = 'ui') {
  let prod = getProduct(id);
  let debugMode = false;
  if (prod === undefined) {
    return { success: false, message: 'Product not found' };
  }
  if (!isInStock(id)) {
    return { success: false, message: 'Out of stock' };
  }
  addToCart(prod);
  return { success: true, message: `Added ${prod.name} to cart` };
}

export function completePurchase(options = {}) {
  let c = getCart();
  let metadata = options.metadata;
  if (c.length == 0) {
    return { success: false, message: 'Cart is empty' };
  }
  let t = getCartTotal();
  if (!canAfford(t)) {
    let n = (t - getBalance()).toFixed(2);
    return { success: false, message: `Need $${n} more` };
  }
  let r = processTransaction(t);
  if (r.success) {
    purchaseCount++;
    for (let i of c) {
      decrementStock(i.id);
    }
    clearCart();
    return { success: true, message: '✓ Thank you for your purchase!' };
  }
  return r;
}

export function refundMoney() {
  return refund();
}

export function resetMachine(fullReset = false) {
  clearCart();
  resetBalance();
  if (fullReset) {
    sessionStart = Date.now();
    purchaseCount = 0;
  }
}

export function getSessionInfo() {
  return {
    startTime: sessionStart,
    purchases: purchaseCount,
  };
}
