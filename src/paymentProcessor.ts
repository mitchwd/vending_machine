type Transaction = { amount: number; timestamp: number };

let balance = 0;
let transactionLog: Transaction[] = [];

export function addMoney(amount: number) {
  return (balance += amount);
}

export function getBalance() {
  return balance;
}

export function canAfford(price: number) {
  return balance >= price;
}

export function processTransaction(price: number) {
  if (!canAfford(price)) {
    return { success: false, message: 'Insufficient funds' };
  }
  balance = balance - price;
  transactionLog.push({ amount: price, timestamp: Date.now() });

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
