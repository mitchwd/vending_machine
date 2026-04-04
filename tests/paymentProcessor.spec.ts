import { addMoney, getBalance } from '../src/paymentProcessor';

it('initial balance is zero', () => {
  expect(getBalance()).toBe(0);
});

it('adds money to the balance', () => {
  addMoney(1.0);
  expect(getBalance()).toBe(1.0);
});
