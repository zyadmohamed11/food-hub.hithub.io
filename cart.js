function setTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  localStorage.setItem('foodhub-theme', theme);
  document.getElementById('btnDark').classList.toggle('active-theme', theme === 'dark');
  document.getElementById('btnLight').classList.toggle('active-theme', theme === 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('foodhub-theme') || 'dark';
  setTheme(saved);
}

const foodIcons = {
  'burger':   '🍔',
  'chicken':  '🍗',
  'pizza':    '🍕',
  'pasta':    '🍝',
  'carbonara':'🍝',
  'arrabbiata':'🍝',
  'salad':    '🥗',
  'caesar':   '🥗',
  'lava':     '🍫',
  'cake':     '🍰',
  'mango':    '🥭',
  'smoothie': '🥤',
  'default':  '🍽️'
};

function getIcon(name) {
  const lower = name.toLowerCase();
  for (const key in foodIcons) {
    if (lower.includes(key)) return foodIcons[key];
  }
  return foodIcons['default'];
}

let cart = [];
let appliedPromo = null;

const PROMO_CODES = {
  'FOOD10':  10,
  'HUB20':   20,
  'WELCOME': 15
};

function loadCart() {
  const raw = localStorage.getItem('foodhub-cart');
  cart = raw ? JSON.parse(raw) : [];

  const consolidated = [];
  cart.forEach(item => {
    const existing = consolidated.find(c => c.name === item.name);
    if (existing) {
      existing.qty += 1;
    } else {
      consolidated.push({ name: item.name, price: item.price, qty: 1, time: item.time });
    }
  });

  cart = consolidated;
  saveCart();
  renderCart();
}

function saveCart() {
  const flat = [];
  cart.forEach(item => {
    for (let i = 0; i < item.qty; i++) {
      flat.push({ name: item.name, price: item.price, time: item.time });
    }
  });
  localStorage.setItem('foodhub-cart', JSON.stringify(flat));
}

function renderCart() {
  const listEl    = document.getElementById('cartItems');
  const emptyEl   = document.getElementById('cartEmpty');
  const summaryEl = document.getElementById('cartSummary');
  const countEl   = document.getElementById('cartCount');

  listEl.innerHTML = '';
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = `(${totalItems})`;

  if (cart.length === 0) {
    emptyEl.style.display  = 'block';
    summaryEl.style.display = 'none';
    return;
  }

  emptyEl.style.display  = 'none';
  summaryEl.style.display = 'block';

  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="item-icon">${getIcon(item.name)}</div>
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-time">${item.time}</div>
      </div>
      <div class="item-price">${item.price * item.qty} <sub>EGP</sub></div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, +1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeItem(${idx})" title="Remove">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    listEl.appendChild(div);
  });

  renderSummary();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function removeItem(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  if (cart.length === 0) return;
  if (!confirm('Clear all cart items?')) return;
  cart = [];
  appliedPromo = null;
  saveCart();
  renderCart();
}

function renderSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 25;
  let discount   = 0;

  if (appliedPromo) {
    discount = Math.round(subtotal * appliedPromo / 100);
  }

  const total = subtotal + delivery - discount;

  document.getElementById('subtotal').textContent    = `${subtotal} EGP`;
  document.getElementById('discountAmt').textContent = appliedPromo ? `−${discount} EGP` : '— EGP';
  document.getElementById('totalAmt').textContent    = `${total} EGP`;
}

function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const msgEl = document.getElementById('promoMsg');

  if (!code) {
    msgEl.textContent = 'Please enter a promo code.';
    msgEl.className   = 'promo-msg error';
    return;
  }

  if (PROMO_CODES[code] !== undefined) {
    appliedPromo      = PROMO_CODES[code];
    msgEl.textContent = `✅ "${code}" applied — ${appliedPromo}% off!`;
    msgEl.className   = 'promo-msg success';
    renderSummary();
  } else {
    appliedPromo      = null;
    msgEl.textContent = '❌ Invalid promo code.';
    msgEl.className   = 'promo-msg error';
    renderSummary();
  }
}

function checkout() {
  if (cart.length === 0) return;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 25;
  let discount   = appliedPromo ? Math.round(subtotal * appliedPromo / 100) : 0;
  const total    = subtotal + delivery - discount;

  const order = {
    id:     'ORD-' + Date.now(),
    items:  cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
    total,
    promo:  appliedPromo ? document.getElementById('promoInput').value.trim().toUpperCase() : null,
    date:   new Date().toLocaleString(),
    status: 'Preparing'
  };

  const history = JSON.parse(localStorage.getItem('foodhub-orders') || '[]');
  history.unshift(order);
  localStorage.setItem('foodhub-orders', JSON.stringify(history));

  cart = [];
  appliedPromo = null;
  saveCart();
  renderCart();

  const successEl = document.getElementById('checkoutSuccess');
  successEl.style.display = 'flex';
  setTimeout(() => { successEl.style.display = 'none'; }, 3500);

  renderHistory();
}

function loadHistory() {
  renderHistory();
}

function renderHistory() {
  const historyEl = document.getElementById('historyList');
  const emptyEl   = document.getElementById('historyEmpty');

  const orders = JSON.parse(localStorage.getItem('foodhub-orders') || '[]');

  const structured = orders.filter(o => o.id && o.items);

  historyEl.innerHTML = '';

  if (structured.length === 0) {
    emptyEl.style.display = 'block';
    return;
  }

  emptyEl.style.display = 'none';

  structured.forEach(order => {
    const statusClass = {
      'Delivered':  'status-delivered',
      'Preparing':  'status-preparing',
      'Cancelled':  'status-cancelled'
    }[order.status] || 'status-preparing';

    const itemsList = order.items
      .map(i => `<span>${i.name}</span> x${i.qty}`)
      .join(' &nbsp;·&nbsp; ');

    const div = document.createElement('div');
    div.className = 'history-card';
    div.innerHTML = `
      <div class="history-header">
        <span class="history-id">${order.id}</span>
        <span class="history-status ${statusClass}">${order.status}</span>
      </div>
      <div class="history-items">${itemsList}</div>
      ${order.promo ? `<div class="history-items">Promo: <span>${order.promo}</span></div>` : ''}
      <div class="history-footer">
        <span>${order.date}</span>
        <span class="history-total">${order.total} EGP</span>
      </div>
    `;
    historyEl.appendChild(div);
  });
}

function clearHistory() {
  const orders = JSON.parse(localStorage.getItem('foodhub-orders') || '[]');
  const remaining = orders.filter(o => !o.id);
  localStorage.setItem('foodhub-orders', JSON.stringify(remaining));
  renderHistory();
}

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadCart();
  loadHistory();
});