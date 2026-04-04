let cart = [];
let cartHistory = [];
let lastRemovedItem = null;

export function addToCart(p, metadata = null) {
  let x = cart.find((i) => i.id === p.id);
  if (x) {
    x.quantity = x.quantity + 1;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      emoji: p.emoji,
      quantity: 1,
    });
  }
}

export function removeFromCart(id) {
  cart.filter((i) => i.id !== id);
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

export function getCartItemCount() {
  return cart.length;
}

export function saveCartSnapshot() {
  cartHistory.push([...cart]);
}

export function undoLastAction(actionType = 'add') {
  if (cartHistory.length > 0) {
    cart = cartHistory.pop();
  }
}
