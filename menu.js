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

let currentFilter = 'all';

function setFilter(filter, btn) {
  currentFilter = filter;

  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  filterCards();
}

function filterCards() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.food-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category.toLowerCase();

    const matchSearch = name.includes(search);
    const matchFilter = currentFilter === 'all' || category === currentFilter;

    if (matchSearch && matchFilter) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  document.getElementById('noResults').style.display =
    visibleCount === 0 ? 'block' : 'none';
}

function addToCart(name, price) {
  const cart = JSON.parse(localStorage.getItem('foodhub-cart') || '[]');

  cart.push({
    name,
    price,
    time: new Date().toLocaleString()
  });

  localStorage.setItem('foodhub-cart', JSON.stringify(cart));

  alert(`✅ ${name} added to cart!`);
}

let selectedCompare = [];

function toggleCompare(checkbox, name) {
  if (checkbox.checked) {
    if (selectedCompare.length >= 2) {
      alert('⚠️ You can only compare 2 items!');
      checkbox.checked = false;
      return;
    }
    selectedCompare.push(name);
  } else {
    selectedCompare = selectedCompare.filter(item => item !== name);
  }

  sessionStorage.setItem('foodhub-compare-items', JSON.stringify(selectedCompare));
}

function showError(id, msg) {
  document.getElementById('err-' + id).textContent = msg;
}

function clearError(id) {
  document.getElementById('err-' + id).textContent = '';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function submitOrder() {
  const name  = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const email = document.getElementById('femail').value.trim();
  const dish  = document.getElementById('fdish').value;
  const notes = document.getElementById('fnotes').value.trim();

  clearError('fname');
  clearError('fphone');
  clearError('femail');
  clearError('fdish');

  let valid = true;

  if (name.length < 3 || !isNaN(name)) {
    showError('fname', 'Name must be at least 3 characters');
    valid = false;
  }

  if (!/^01[0-9]{9}$/.test(phone)) {
    showError('fphone', 'Enter valid Egyptian phone number');
    valid = false;
  }

  if (!validateEmail(email)) {
    showError('femail', 'Invalid email');
    valid = false;
  }

  if (!dish) {
    showError('fdish', 'Please select a dish');
    valid = false;
  }

  if (!valid) return;

  const order = { name, phone, email, dish, notes };

  const orders = JSON.parse(localStorage.getItem('foodhub-orders') || '[]');
  orders.push(order);

  localStorage.setItem('foodhub-orders', JSON.stringify(orders));
  sessionStorage.setItem('foodhub-last-order', JSON.stringify(order));

  document.getElementById('formSuccess').style.display = 'block';

  document.getElementById('fname').value = '';
  document.getElementById('fphone').value = '';
  document.getElementById('femail').value = '';
  document.getElementById('fdish').value = '';
  document.getElementById('fnotes').value = '';

  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'none';
  }, 3000);
}

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  
  const saved = sessionStorage.getItem('foodhub-compare-items');
  if (saved) {
    selectedCompare = JSON.parse(saved);
  }
});