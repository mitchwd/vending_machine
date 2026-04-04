type PaymentMethod = 'cash' | 'card';
type Transaction = { amount: number; timestamp: number };

let balance = 0;
let transactionLog: Transaction[] = [];

const denominations = [
  { name: 'Dollar', value: 1.0 },
  { name: 'Quarter', value: 0.25 },
  { name: 'Dime', value: 0.1 },
  { name: 'Nickel', value: 0.05 },
];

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

// Probably remove these

/** @deprecated This is never used. **/
export function getTransactionHistory(limit = 10) {
  return transactionLog.slice(-limit);
}

/** @deprecated This is never used. **/
export function validatePaymentMethod(method: PaymentMethod = 'cash') {
  return method === 'cash' || method === 'card';
}

/** @deprecated This is never used. **/
export function getChange(amount: number) {
  let c = balance - amount;
  let out = [];
  for (let d of denominations) {
    while (c >= d.value) {
      out.push(d.name);
      c -= d.value;
      c = Math.round(c * 100) / 100;
    }
  }
  return out;
}
