import type { Result } from './vendingMachine';

let balance = 0;

export function getBalance(): number {
  return balance;
}

export function addMoney(amount: number) {
  balance = Math.round((balance += amount) * 100) / 100;
  return balance;
}

export function canAfford(price: number): boolean {
  return balance >= price;
}

export function processTransaction(price: number): Result {
  if (!canAfford(price)) {
    return { success: false, message: 'Insufficient funds' };
  }
  balance = Math.round((balance - price) * 100) / 100;

  return {
    success: true,
    message: 'Transaction complete',
  };
}

export function refund(): number {
  const refundAmount = balance;
  balance = 0;
  return refundAmount;
}

export function resetBalance(): void {
  balance = 0;
}
