import type { Result } from './vendingMachine';

let balance = 0;

export function addMoney(amount: number) {
  return (balance += amount);
}

export function getBalance() {
  return balance;
}

export function canAfford(price: number) {
  return balance >= price;
}

export function processTransaction(price: number): Result {
  if (!canAfford(price)) {
    return { success: false, message: 'Insufficient funds' };
  }
  balance = balance - price;

  return {
    success: true,
    message: 'Transaction complete',
  };
}

export function refund() {
  const refundAmount = balance;
  balance = 0;
  return refundAmount;
}

export function resetBalance() {
  balance = 0;
}
