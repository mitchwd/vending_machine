let balance = 0;
let transactionLog = [];
let lastTransaction = null;

const denominations = [
  { name: 'Dollar', value: 1.0 },
  { name: 'Quarter', value: 0.25 },
  { name: 'Dime', value: 0.1 },
  { name: 'Nickel', value: 0.05 },
];

export function addMoney(amount) {
  balance += amount;
  return balance;
}

export function getBalance() {
  return balance;
}

export function canAfford(p) {
  return balance >= p;
}

export function processTransaction(amt, reference = null) {
  if (!canAfford(amt)) {
    return { success: false, message: 'Insufficient funds' };
  }
  balance = balance - amt;
  lastTransaction = { amount: amt, timestamp: Date.now() };
  transactionLog.push(lastTransaction);
  return {
    success: true,
    message: 'Transaction complete',
  };
}

export function getChange(amt) {
  let c = balance - amt;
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

export function refund() {
  const refundAmount = balance;
  balance = 0;
  return refundAmount;
}

export function resetBalance() {
  balance = 0;
}

export function getTransactionHistory(limit = 10) {
  return transactionLog.slice(-limit);
}

export function validatePaymentMethod(method = 'cash') {
  return method === 'cash' || method === 'card';
}
