import { addMoney, canAfford, getBalance, processTransaction, refund, resetBalance } from '../src/paymentProcessor';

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

it('resets balance to zero after refund', () => {
  addMoney(4.0);
  expect(getBalance()).toBe(4.0);

  refund();
  expect(getBalance()).toBe(0);
});

it('calculates affordability (under)', () => {
  addMoney(5.0);

  expect(canAfford(2.0)).toBe(true);
});

it('calculates affordability (over)', () => {
  addMoney(5.0);

  expect(canAfford(6.0)).toBe(false);
});

it('calculates affordability (exact)', () => {
  addMoney(5.0);

  expect(canAfford(5.0)).toBe(true);
});

it('returns an error on insufficient funds', () => {
  addMoney(1.0);

  expect(processTransaction(2.0)).toEqual({ success: false, message: 'Insufficient funds' });
});

it('returns a success on sufficient funds', () => {
  addMoney(2.0);

  expect(processTransaction(1.0)).toEqual({ success: true, message: 'Transaction complete' });
});

it('handles floating point precision issues', () => {
  addMoney(0.3);
  addMoney(0.3);
  addMoney(0.3);

  expect(processTransaction(0.9)).toEqual({ success: true, message: 'Transaction complete' });
  expect(getBalance()).toBe(0.0);
});

it('handles floating point precision issues (over)', () => {
  addMoney(0.3);
  addMoney(0.3);
  addMoney(0.4);

  expect(processTransaction(0.9)).toEqual({ success: true, message: 'Transaction complete' });
  expect(getBalance()).toBe(0.1);
});
