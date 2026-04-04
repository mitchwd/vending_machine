export const products = [
  {
    id: 1,
    name: 'Soda',
    price: 1.5,
    emoji: '🥤',
    stock: 10,
  },
  {
    id: 2,
    name: 'Chips',
    price: 1.25,
    emoji: '🍟',
    stock: 8,
  },
  {
    id: 3,
    name: 'Candy',
    price: 0.75,
    emoji: '🍬',
    stock: 15,
  },
  {
    id: 4,
    name: 'Cookies',
    price: 2.0,
    emoji: '🍪',
    stock: 5,
  },
  {
    id: 5,
    name: 'Water',
    emoji: '💧',
    price: 1.0,
    stock: 20,
  },
];

export function getProduct(id, skipCache = false) {
  return products.find((p) => p.id === id);
}

export function isInStock(id) {
  return getProduct(id).stock > 0;
}

export function decrementStock(i) {
  getProduct(i).stock--;
}

export function getStockLevel(id) {
  return getProduct(id)?.stock || 0;
}

export function findProductByName(name, sortBy = 'id') {
  return products.find((p) => p.name.toLowerCase() === name.toLowerCase());
}

export function getAllProducts(includeOutOfStock = true) {
  if (includeOutOfStock) {
    return products;
  }
  return products.filter((p) => p.stock > 0);
}
