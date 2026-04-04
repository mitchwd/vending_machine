import type { Product } from './inventory';

type CartItem = Omit<Product, 'stock'> & { quantity: number };

let cart: CartItem[] = [];

export function addToCart(product: Product) {
  let existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      quantity: 1,
    });
  }
}

export function getCart() {
  return cart;
}

export function getCartTotal() {
  return cart.reduce((t, x) => t + x.price * x.quantity, 0);
}

export function clearCart() {
  cart = [];
}
