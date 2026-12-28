// Change this placeholder to your canteen's name.
const storeName = 'Office Canteen';

// Prices are in rupees. Use null for dishes with no listed price.
const menu = [
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    items: [
      { id: 'veg-fried-rice', name: 'Veg Fried Rice', price: 80 },
      { id: 'egg-fried-rice', name: 'Egg Fried Rice', price: 90 },
      { id: 'chicken-fried-rice', name: 'Chicken Fried Rice', price: 100 },
      { id: 'double-egg-fried-rice', name: 'Double Egg Fried Rice', price: 100 },
      { id: 'double-egg-chicken-fried-rice', name: 'Double Egg Chicken Fried Rice', price: 110 },
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    items: [
      { id: 'veg-noodles', name: 'Veg Noodles', price: 80 },
      { id: 'egg-noodles', name: 'Egg Noodles', price: 90 },
      { id: 'chicken-noodles', name: 'Chicken Noodles', price: 100 },
      { id: 'double-egg-noodles', name: 'Double Egg Noodles', price: 100 },
      { id: 'double-egg-chicken-noodles', name: 'Double Egg Chicken Noodles', price: 110 },
    ],
  },
];

const maxQuantity = 20;
const items = menu.flatMap(category => category.items);
const cart = new Map();
const money = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  trailingZeroDisplay: 'stripIfInteger',
});
const timestamp = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
const $ = selector => document.querySelector(selector);
const form = $('#order-form');
const nameInput = $('#name');
const error = $('#error');
const receipt = $('#receipt');
const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function hasPrice(item) {
  return Number.isFinite(item.price) && item.price >= 0;
}

function selectedItems() {
  return items.filter(item => cart.has(item.id));
}

function renderOrderList(list, total, selected) {
  list.replaceChildren(...selected.map(item => {
    const quantity = cart.get(item.id);
    const row = element('li', 'order-row');
    const label = element('span', '', item.name);
    const amount = element('strong', 'line-quantity', '×' + quantity);
    amount.setAttribute('aria-label', 'Quantity ' + quantity);
    row.append(label, amount);
    return row;
  }));

  const showTotal = selected.length > 0 && selected.every(hasPrice);
  total.hidden = !showTotal;
  total.querySelector('strong').textContent = showTotal
    ? money.format(selected.reduce((sum, item) => sum + item.price * cart.get(item.id), 0))
    : '';
}

function renderSummary() {
  const selected = selectedItems();
  const count = selected.reduce((sum, item) => sum + cart.get(item.id), 0);
  const countText = count + (count === 1 ? ' item' : ' items');
  $('#empty').hidden = count > 0;
  $('#selection').hidden = count === 0;
  $('#count').textContent = countText;
  $('#review-count').textContent = countText;
  $('#review').hidden = count === 0;
  renderOrderList($('#selection'), $('#summary-total'), selected);
}

function clearError() {
  error.textContent = '';
  delete error.dataset.field;
  nameInput.removeAttribute('aria-invalid');
  nameInput.removeAttribute('aria-describedby');
}

function createItemCard(item) {
  const card = element('li', 'item-card');
  const details = element('div', 'item-details');
  details.append(element('h4', '', item.name));

  if (hasPrice(item)) {
    details.append(element('span', 'item-price', money.format(item.price)));
  }

  const controls = element('div', 'quantity');
  const minus = element('button', 'quantity-button', '−');
  const plus = element('button', 'quantity-button', '+');
  const value = element('span', 'quantity-value', '0');
  value.setAttribute('aria-label', 'Quantity 0');
  minus.type = plus.type = 'button';
  minus.setAttribute('aria-label', 'Remove one ' + item.name);
  plus.setAttribute('aria-label', 'Add one ' + item.name);
  minus.setAttribute('aria-disabled', 'true');

  let quantityAnimation;

  function changeQuantity(delta) {
    const current = cart.get(item.id) || 0;
    const next = current + delta;
    if (next < 0 || next > maxQuantity) return;

    if (next > 0) cart.set(item.id, next);
    else cart.delete(item.id);

    card.classList.toggle('is-selected', next > 0);
    value.textContent = next;
    value.setAttribute('aria-label', 'Quantity ' + next);
    quantityAnimation?.cancel();
    if (motionPreference.matches) {
      quantityAnimation = value.animate([
        { transform: 'scale(.88)' },
        { transform: 'scale(1.18)', offset: .55 },
        { transform: 'scale(1)' },
      ], { duration: 200, easing: 'ease-out' });
    }
    minus.setAttribute('aria-disabled', String(next === 0));
    plus.setAttribute('aria-disabled', String(next === maxQuantity));
    if (error.dataset.field === 'items') clearError();
    renderSummary();
    $('#quantity-status').textContent = item.name + ', quantity ' + next + '.';
  }

  minus.addEventListener('click', () => changeQuantity(-1));
  plus.addEventListener('click', () => changeQuantity(1));
  controls.append(minus, value, plus);
  card.append(details, controls);
  return card;
}

function renderMenu() {
  for (const category of menu) {
    const link = element('a', 'category-link', category.name);
    link.href = '#' + category.id;
    $('#category-links').append(link);

    const section = element('section', 'category');
    section.id = category.id;
    section.setAttribute('aria-labelledby', category.id + '-title');
    const heading = element('h3', 'category-title', category.name);
    heading.id = category.id + '-title';
    const icon = element('span', 'category-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(element('span', 'bowl-icon'));
    heading.prepend(icon);
    const list = element('ul', 'item-list');
    list.append(...category.items.map(createItemCard));
    section.append(heading, list);
    $('#menu').append(section);
  }
}

function makeReference() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
  return 'OC-' + hex.match(/.{4}/g).join('-');
}

function showError(message, field) {
  error.dataset.field = field;
  error.textContent = message;
  if (field === 'name') {
    nameInput.setAttribute('aria-invalid', 'true');
    nameInput.setAttribute('aria-describedby', 'error');
    nameInput.focus();
  }
}

nameInput.addEventListener('input', () => {
  if (error.dataset.field === 'name' && nameInput.value.trim()) clearError();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  clearError();
  const selected = selectedItems();
  const customer = nameInput.value.trim();

  if (!selected.length) {
    showError('Add at least one dish to create an order card.', 'items');
    return;
  }
  if (!customer) {
    showError('Enter your name to create an order card.', 'name');
    return;
  }

  let reference;
  try {
    reference = makeReference();
  } catch {
    showError('Could not create a reference ID. Try opening the menu in a modern browser.', 'reference');
    return;
  }

  const now = new Date();
  $('#order-id').textContent = reference;
  $('#receipt-name').textContent = customer;
  const time = $('#receipt-time');
  time.dateTime = now.toISOString();
  time.textContent = timestamp.format(now);
  renderOrderList($('#receipt-items'), $('#receipt-total'), selected);
  receipt.showModal();
});

document.title = storeName + ' | Menu';
document.querySelectorAll('[data-store-name]').forEach(node => { node.textContent = storeName; });
renderMenu();
renderSummary();
