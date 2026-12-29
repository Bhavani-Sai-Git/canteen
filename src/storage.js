// Orders and the customer's name stay in this browser's localStorage.
// Nothing is sent anywhere. Every access is guarded because storage can be blocked.
const ordersKey = 'office-canteen:orders';
const nameKey = 'office-canteen:name';
const maxSavedOrders = 50;

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is unavailable or full. The app keeps working for this visit.
  }
}

export function loadOrders() {
  const orders = read(ordersKey, []);
  return Array.isArray(orders) ? orders.filter(order => order?.reference && Array.isArray(order.lines)) : [];
}

export const saveOrders = orders => write(ordersKey, orders.slice(0, maxSavedOrders));
export function loadName() {
  const name = read(nameKey, '');
  return typeof name === 'string' ? name : '';
}

export const saveName = name => write(nameKey, name);
