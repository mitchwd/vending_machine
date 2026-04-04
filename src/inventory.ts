export type Product = {
  id: number;
  name: string;
  price: number;
  emoji: string;
  stock: number;
};

export const products: Product[] = [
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

export function getProduct(id: number) {
  return products.find((product) => product.id === id);
}

export function getAllProducts(includeOutOfStock = true) {
  if (includeOutOfStock) {
    return products;
  }
  return products.filter((product) => product.stock > 0);
}

export function findProductByName(name: string) {
  return products.find((product) => product.name.toLowerCase() === name.toLowerCase());
}

export function isInStock(id: number, count: number) {
  const product = getProduct(id);
  if (product) {
    return product.stock >= count;
  }
}

export function decrementStock(id: number, count: number) {
  const product = getProduct(id);
  if (product) {
    product.stock -= count;
  }
}

export function getStockLevel(id: number) {
  return getProduct(id)?.stock || 0;
}
