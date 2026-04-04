import { addToCart, clearCart, getCart, getCartTotal } from '../src/cart';
import { products } from '../src/inventory';

beforeEach(() => {
  clearCart();
});

it('retrieves a cart', () => {
  expect(getCart()).toBeDefined();
});

it('can add a new item to a cart', () => {
  const soda = products[0];

  addToCart(soda);
  expect(getCart()).toEqual([
    {
      id: soda.id,
      name: soda.name,
      price: soda.price,
      emoji: '🥤',
      quantity: 1,
    },
  ]);
});

it('can add an existing item to a cart', () => {
  const soda = products[0];

  addToCart(soda);
  addToCart(soda);
  expect(getCart()).toEqual([
    {
      id: soda.id,
      name: soda.name,
      price: soda.price,
      emoji: '🥤',
      quantity: 2,
    },
  ]);
});

it('can add a mix of items to a cart', () => {
  const soda = products[0];
  const cookies = products[3];

  addToCart(soda);
  addToCart(soda);
  addToCart(cookies);
  expect(getCart()).toEqual([
    {
      id: soda.id,
      name: soda.name,
      price: soda.price,
      emoji: '🥤',
      quantity: 2,
    },
    {
      id: cookies.id,
      name: cookies.name,
      price: cookies.price,
      emoji: '🍪',
      quantity: 1,
    },
  ]);
});

it('can clear a cart', () => {
  const soda = products[0];
  addToCart(soda);
  expect(getCart()).not.toEqual([]);

  clearCart();
  expect(getCart()).toEqual([]);
});

it('can total up a cart', () => {
  const soda = products[0];
  const cookies = products[3];
  addToCart(soda); // 1.5
  addToCart(soda); // 1.5
  addToCart(cookies); // 2.0

  expect(getCartTotal()).toEqual(5.0);
});
