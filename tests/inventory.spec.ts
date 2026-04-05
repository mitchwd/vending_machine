import { decrementStock, getStockLevel, isInStock, products } from '../src/inventory';

const productId = products[0].id;

beforeAll(() => {
  // Check that the first product has at least 1 stock
  if (products[productId].stock < 2) {
    throw new Error('Test requires at least 2 stock for the first product');
  }
});

it('returns the stock level for a valid product', () => {
  expect(getStockLevel(productId)).toEqual(10);
});

it('returns zero for an invalid product', () => {
  expect(getStockLevel(-1)).toEqual(0);
});

it('correctly identifies when a product is in stock (requesting just one)', () => {
  expect(isInStock(productId, 1)).toBe(true);
});

it('correctly identifies when a product is in stock (requesting exact stock count)', () => {
  const initialStock = getStockLevel(productId);

  expect(isInStock(productId, initialStock)).toBe(true);
});

it('correctly identifies when a product is out of stock (requesting more than available)', () => {
  const initialStock = getStockLevel(productId);

  expect(isInStock(productId, initialStock + 1)).toBe(false);
});

it('decrements stock correctly', () => {
  const initialStock = getStockLevel(productId);

  decrementStock(productId, 2);
  expect(getStockLevel(productId)).toEqual(initialStock - 2);
});

it('throws an error when checking stock for an invalid product', () => {
  expect(() => isInStock(-1, 1)).toThrow('Product not found');
});

it('throws an error when decrementing stock for an invalid product', () => {
  expect(() => decrementStock(-1, 1)).toThrow('Product not found');
});
