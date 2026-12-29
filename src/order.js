export const maxQuantity = 20;

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  trailingZeroDisplay: 'stripIfInteger',
});

const timestamp = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const clock = new Intl.DateTimeFormat('en-IN', { timeStyle: 'short' });
const shortDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });

export const formatPrice = price => currency.format(price);
export const formatCreated = date => timestamp.format(date);
export const formatCount = count => `${count} ${count === 1 ? 'item' : 'items'}`;
export const hasPrice = price => Number.isFinite(price) && price >= 0;

export function formatWhen(date, now = new Date()) {
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - day) / 86400000);
  if (days === 0) return `Today, ${clock.format(date)}`;
  if (days === 1) return `Yesterday, ${clock.format(date)}`;
  return `${shortDate.format(date)}, ${clock.format(date)}`;
}

export function summarizeOrder(menu, quantities) {
  const lines = menu.flatMap(category => category.items.map(item => ({ ...item, category: category.id })))
    .filter(item => quantities[item.id] > 0)
    .map(item => ({ ...item, quantity: quantities[item.id] }));

  return {
    lines,
    count: lines.reduce((count, line) => count + line.quantity, 0),
    total: lines.length && lines.every(line => hasPrice(line.price))
      ? lines.reduce((total, line) => total + line.price * line.quantity, 0)
      : null,
  };
}

export function makeReference() {
  const words = globalThis.crypto.getRandomValues(new Uint16Array(4));
  const groups = Array.from(words, word => word.toString(16).toUpperCase().padStart(4, '0'));
  return `OC-${groups.join('-')}`;
}
