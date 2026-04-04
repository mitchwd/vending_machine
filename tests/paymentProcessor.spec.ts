import { addMoney, getBalance, refund, resetBalance } from '../src/paymentProcessor';

beforeEach(() => {
  resetBalance();
});

it('initial balance is zero', () => {
  expect(getBalance()).toBe(0);
});

it('can add money to the balance', () => {
  addMoney(1.0);
  expect(getBalance()).toBe(1.0);
});

it('can reset the balance', () => {
  addMoney(2.0);
  expect(getBalance()).toBe(2.0);

  resetBalance();
  expect(getBalance()).toBe(0);
});

it('can refund a balance', () => {
  addMoney(3.0);
  expect(getBalance()).toBe(3.0);

  expect(refund()).toBe(3.0);
});
