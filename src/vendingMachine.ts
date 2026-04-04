import { addToCart, clearCart, getCart, getCartTotal } from './cart';
import { decrementStock, getProduct, getStockLevel } from './inventory';
import { canAfford, getBalance, processTransaction, refund, resetBalance } from './paymentProcessor';

export type Result = { success: boolean; message: string };

export function addItemToCart(id: number): Result {
  let product = getProduct(id);
  if (product === undefined) {
    return { success: false, message: 'Product not found' };
  }

  let cart = getCart();
  let cartItem = cart.find((item) => item.id === id);
  let cartQuantity = cartItem?.quantity ?? 0;
  let availableStock = getStockLevel(id);

  if (cartQuantity >= availableStock) {
    return { success: false, message: 'Out of stock' };
  }
  addToCart(product);
  return { success: true, message: `Added ${product.name} to cart` };
}

export function completePurchase(): Result {
  let cart = getCart();
  if (cart.length === 0) {
    return { success: false, message: 'Cart is empty' };
  }
  let total = getCartTotal();
  if (!canAfford(total)) {
    let n = (total - getBalance()).toFixed(2);
    return { success: false, message: `Need $${n} more` };
  }
  let purchase = processTransaction(total);
  if (purchase.success) {
    for (let i of cart) {
      decrementStock(i.id, i.quantity);
    }
    clearCart();
    return { success: true, message: '✓ Thank you for your purchase!' };
  }
  return purchase;
}

export function refundMoney(): number {
  return refund();
}

export function resetMachine(): void {
  clearCart();
  resetBalance();
}
