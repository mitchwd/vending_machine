import { getCart } from '../src/cart';
import { products } from '../src/inventory';
import { addMoney, getBalance } from '../src/paymentProcessor';
import { addItemToCart, completePurchase, refundMoney, resetMachine } from '../src/vendingMachine';

beforeEach(() => {
  resetMachine();
});

it('can reset the vending machine', () => {
  addMoney(5.0);
  addItemToCart(1);
  addItemToCart(2);

  resetMachine();

  expect(getBalance()).toBe(0);
  expect(getCart()).toEqual([]);
});

it('can process a refund', () => {
  addMoney(3.0);
  expect(getBalance()).toBe(3.0);

  refundMoney();

  expect(getBalance()).toBe(0);
});

it('can add an item to the cart', () => {
  expect(addItemToCart(products[0].id)).toEqual({ success: true, message: `Added ${products[0].name} to cart` });
});

it('can add multiples of the same item to the cart', () => {
  expect(addItemToCart(products[0].id)).toEqual({ success: true, message: `Added ${products[0].name} to cart` });
  expect(addItemToCart(products[0].id)).toEqual({ success: true, message: `Added ${products[0].name} to cart` });
});

it('can add multiple different items to the cart', () => {
  expect(addItemToCart(products[0].id)).toEqual({ success: true, message: `Added ${products[0].name} to cart` });
  expect(addItemToCart(products[1].id)).toEqual({ success: true, message: `Added ${products[1].name} to cart` });
});

it('cannot add non existent items to the cart', () => {
  const nonExistentId = products.length + 1;
  expect(addItemToCart(nonExistentId)).toEqual({ success: false, message: `Product not found` });
});

it('cannot add out of stock items to the cart', () => {
  // Attempt to add more than the available stock to the cart
  for (let i = 0; i < products[0].stock; i++) {
    expect(addItemToCart(products[0].id)).toEqual({ success: true, message: `Added ${products[0].name} to cart` });
  }
  expect(addItemToCart(products[0].id)).toEqual({ success: false, message: `Out of stock` });
});

it('cannot complete purchase with an empty cart', () => {
  expect(completePurchase()).toEqual({ success: false, message: 'Cart is empty' });
});

it('cannot complete purchase without enough money', () => {
  addItemToCart(products[0].id);
  expect(completePurchase()).toEqual({ success: false, message: `Need $${products[0].price.toFixed(2)} more` });
});

it('can complete a purchase', () => {
  addMoney(5.0);
  addItemToCart(products[0].id); // 1.5
  addItemToCart(products[0].id); // 1.5
  expect(completePurchase()).toEqual({ success: true, message: '✓ Thank you for your purchase!' });
  expect(getBalance()).toBe(2.0);
});
