const dishes = {
  'smash-burger': {
    name: 'Classic Smash Burger',
    img: 'images-folder/smash-burger.jpg',
    price: 85,
    calories: 720,
    protein: 42,
    carbs: 55,
    fat: 35,
    rating: 4.9,
    category: 'Burger',
    allergens: 'Gluten, Dairy',
    prepTime: '12 min',
    spicy: 'Medium',
  },
  'chicken-burger': {
    name: 'Crispy Chicken Burger',
    img: 'images-folder/crispy-chicken-burger.jpg',
    price: 75,
    calories: 620,
    protein: 38,
    carbs: 50,
    fat: 28,
    rating: 4.6,
    category: 'Burger',
    allergens: 'Gluten, Eggs',
    prepTime: '10 min',
    spicy: 'Low',
  },
  'pepperoni': {
    name: 'Pepperoni Inferno',
    img: 'images-folder/pepproni-pizza.jpg',
    price: 120,
    calories: 850,
    protein: 36,
    carbs: 90,
    fat: 38,
    rating: 4.8,
    category: 'Pizza',
    allergens: 'Gluten, Dairy',
    prepTime: '20 min',
    spicy: 'High',
  },
  'margherita': {
    name: 'Classic Margherita',
    img: 'images-folder/margherita.jpg',
    price: 95,
    calories: 680,
    protein: 24,
    carbs: 85,
    fat: 22,
    rating: 4.5,
    category: 'Pizza',
    allergens: 'Gluten, Dairy',
    prepTime: '18 min',
    spicy: 'None',
  },
  'carbonara': {
    name: 'Spaghetti Carbonara',
    img: 'images-folder/carbonara.jpg',
    price: 110,
    calories: 760,
    protein: 30,
    carbs: 80,
    fat: 32,
    rating: 4.9,
    category: 'Pasta',
    allergens: 'Gluten, Eggs, Dairy',
    prepTime: '15 min',
    spicy: 'None',
  },
  'arrabbiata': {
    name: 'Penne Arrabbiata',
    img: 'images-folder/arrabbiata.jpg',
    price: 90,
    calories: 580,
    protein: 18,
    carbs: 78,
    fat: 14,
    rating: 4.4,
    category: 'Pasta',
    allergens: 'Gluten',
    prepTime: '14 min',
    spicy: 'High',
  },
  'caesar': {
    name: 'Caesar Salad',
    img: 'images-folder/caesar-salad.jpg',
    price: 65,
    calories: 320,
    protein: 14,
    carbs: 18,
    fat: 22,
    rating: 4.3,
    category: 'Salad',
    allergens: 'Dairy, Fish',
    prepTime: '8 min',
    spicy: 'None',
  },
  'lava-cake': {
    name: 'Chocolate Lava Cake',
    img: 'images-folder/lava-cake.jpg',
    price: 55,
    calories: 480,
    protein: 8,
    carbs: 58,
    fat: 24,
    rating: 5.0,
    category: 'Dessert',
    allergens: 'Gluten, Dairy, Eggs',
    prepTime: '15 min',
    spicy: 'None',
  },
  'mango': {
    name: 'Mango Blast Smoothie',
    img: 'images-folder/mango-blast.jpg',
    price: 40,
    calories: 210,
    protein: 3,
    carbs: 48,
    fat: 2,
    rating: 4.7,
    category: 'Drink',
    allergens: 'None',
    prepTime: '5 min',
    spicy: 'None',
  },
};

function updatePreview(num) {
  const key = document.getElementById('dish' + num).value;
  const img = document.getElementById('img' + num);
  const nameEl = document.getElementById('name' + num);

  if (key && dishes[key]) {
    img.src = dishes[key].img;
    img.alt = dishes[key].name;
    nameEl.textContent = dishes[key].name;
  } else {
    img.src = './images-folder/default-food.jpg';
    nameEl.textContent = 'Select a dish above';
  }
}
function validateSelection() {
  const d1 = document.getElementById('dish1').value;
  const d2 = document.getElementById('dish2').value;

  if (!d1 || !d2) {
    alert('⚠️ Please select two dishes to compare!');
    return false;
  }
  if (d1 === d2) {
    alert('⚠️ Please select two different dishes!');
    return false;
  }
  return true;
}

function runCompare() {
  if (!validateSelection()) return;

  const key1 = document.getElementById('dish1').value;
  const key2 = document.getElementById('dish2').value;
  const d1 = dishes[key1];
  const d2 = dishes[key2];

  document.getElementById('th1').textContent = d1.name;
  document.getElementById('th2').textContent = d2.name;

  const rows = [
    { label: '🏷️ Category',    v1: d1.category,            v2: d2.category,            compare: false },
    { label: '💰 Price (EGP)', v1: d1.price + ' EGP',      v2: d2.price + ' EGP',      compare: true, raw1: d1.price,    raw2: d2.price,    lowerIsBetter: true },
    { label: '⭐ Rating',       v1: d1.rating + ' / 5',     v2: d2.rating + ' / 5',     compare: true, raw1: d1.rating,   raw2: d2.rating,   lowerIsBetter: false },
    { label: '🔥 Calories',     v1: d1.calories + ' kcal',  v2: d2.calories + ' kcal',  compare: true, raw1: d1.calories, raw2: d2.calories, lowerIsBetter: true },
    { label: '💪 Protein',      v1: d1.protein + 'g',       v2: d2.protein + 'g',       compare: true, raw1: d1.protein,  raw2: d2.protein,  lowerIsBetter: false },
    { label: '🍞 Carbs',        v1: d1.carbs + 'g',         v2: d2.carbs + 'g',         compare: true, raw1: d1.carbs,    raw2: d2.carbs,    lowerIsBetter: true },
    { label: '🫧 Fat',          v1: d1.fat + 'g',           v2: d2.fat + 'g',           compare: true, raw1: d1.fat,      raw2: d2.fat,      lowerIsBetter: true },
    { label: '⏱️ Prep Time',    v1: d1.prepTime,            v2: d2.prepTime,            compare: false },
    { label: '🌶️ Spicy Level',  v1: d1.spicy,               v2: d2.spicy,               compare: false },
    { label: '⚠️ Allergens',    v1: d1.allergens,           v2: d2.allergens,           compare: false },
  ];

  let score1 = 0, score2 = 0;
  const tbody = document.getElementById('compareBody');
  tbody.innerHTML = '';

  rows.forEach(row => {
    const tr = document.createElement('tr');
    let td1Class = '', td2Class = '';

    if (row.compare) {
      const better1 = row.lowerIsBetter ? row.raw1 < row.raw2 : row.raw1 > row.raw2;
      const better2 = row.lowerIsBetter ? row.raw2 < row.raw1 : row.raw2 > row.raw1;
      if (better1) { td1Class = 'winner'; score1++; }
      if (better2) { td2Class = 'winner'; score2++; }
      if (!better1 && !better2) { td1Class = ''; td2Class = ''; }
    }

    tr.innerHTML = `
      <td>${row.label}</td>
      <td class="${td1Class}">${row.v1}</td>
      <td class="${td2Class}">${row.v2}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('compareTableWrap').style.display = 'block';
  document.getElementById('resultHeading').style.display = 'block';

  const banner = document.getElementById('winnerBanner');
  banner.style.display = 'block';
  const winnerTitle = document.getElementById('winnerTitle');
  const winnerDesc  = document.getElementById('winnerDesc');

  if (score1 > score2) {
    winnerTitle.textContent = '🏆 Winner: ' + d1.name;
    winnerDesc.textContent  = d1.name + ' wins ' + score1 + ' vs ' + score2 + ' categories!';
  } else if (score2 > score1) {
    winnerTitle.textContent = '🏆 Winner: ' + d2.name;
    winnerDesc.textContent  = d2.name + ' wins ' + score2 + ' vs ' + score1 + ' categories!';
  } else {
    winnerTitle.textContent = '🤝 It\'s a Tie!';
    winnerDesc.textContent  = 'Both dishes are equally matched across all categories.';
  }

  saveCompareHistory(d1.name, d2.name, score1 > score2 ? d1.name : score2 > score1 ? d2.name : 'Tie');

  document.getElementById('resultHeading').scrollIntoView({ behavior: 'smooth' });
}

function saveCompareHistory(name1, name2, winner) {
  const history = JSON.parse(localStorage.getItem('foodhub-compare-history') || '[]');
  history.unshift({ name1, name2, winner, time: new Date().toLocaleString() });
  // Keep only last 5
  if (history.length > 5) history.pop();
  localStorage.setItem('foodhub-compare-history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem('foodhub-compare-history') || '[]');
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    list.innerHTML = '<p class="history-empty">No comparisons yet. Compare two dishes to see history here.</p>';
    return;
  }
  list.innerHTML = history.map(h => `
    <div class="history-item">
      <span>${h.name1}</span> vs <span>${h.name2}</span>
      &nbsp;→&nbsp; 🏆 <span>${h.winner}</span>
      <small style="color:var(--muted); margin-left:auto;">${h.time}</small>
    </div>
  `).join('');
}

function saveSession(key1, key2) {
  sessionStorage.setItem('foodhub-last-compare', JSON.stringify({ key1, key2 }));
}

function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expires + '; path=/';
}

function getCookie(name) {
  return document.cookie.split('; ').reduce((r, v) => {
    const parts = v.split('=');
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, null);
}

function setTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  localStorage.setItem('foodhub-theme', theme);
  setCookie('foodhub-theme', theme, 30);
  document.getElementById('btnDark').classList.toggle('active-theme', theme === 'dark');
  document.getElementById('btnLight').classList.toggle('active-theme', theme === 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('foodhub-theme') || getCookie('foodhub-theme') || 'dark';
  setTheme(saved);
}

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  renderHistory();

  const last = sessionStorage.getItem('foodhub-last-compare');
  if (last) {
    const { key1, key2 } = JSON.parse(last);
    if (key1) { document.getElementById('dish1').value = key1; updatePreview(1); }
    if (key2) { document.getElementById('dish2').value = key2; updatePreview(2); }
  }
});