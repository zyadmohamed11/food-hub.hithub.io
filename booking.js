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

// Validation Helpers
function showError(id, msg) {
  document.getElementById('err-' + id).textContent = msg;
}

function clearError(id) {
  document.getElementById('err-' + id).textContent = '';
}

function submitBooking() {
  const name = document.getElementById('bname').value.trim();
  const phone = document.getElementById('bphone').value.trim();
  const date = document.getElementById('bdate').value;
  const time = document.getElementById('btime').value;
  const guests = document.getElementById('bguests').value;
  const zone = document.getElementById('bzone').value;
  const notes = document.getElementById('bnotes').value.trim();

  ['bname', 'bphone', 'bdate', 'btime', 'bguests'].forEach(clearError);

  let valid = true;

  if (name.length < 3) {
    showError('bname', 'Name is too short');
    valid = false;
  }

  if (!/^01[0-9]{9}$/.test(phone)) {
    showError('bphone', 'Invalid Egyptian phone number');
    valid = false;
  }

  if (!date) {
    showError('bdate', 'Please select a date');
    valid = false;
  }

  if (!time) {
    showError('btime', 'Please select a time');
    valid = false;
  }

  if (guests < 1 || guests > 20) {
    showError('bguests', 'Guests must be between 1 and 20');
    valid = false;
  }

  if (!valid) return;

  const bookingData = { name, phone, date, time, guests, zone, notes };
  const allBookings = JSON.parse(localStorage.getItem('foodhub-bookings') || '[]');
  allBookings.push(bookingData);
  localStorage.setItem('foodhub-bookings', JSON.stringify(allBookings));

  document.getElementById('bookingSuccess').style.display = 'block';

  ['bname', 'bphone', 'bdate', 'btime', 'bguests', 'bnotes'].forEach(id => {
    document.getElementById(id).value = '';
  });

  setTimeout(() => {
    document.getElementById('bookingSuccess').style.display = 'none';
  }, 4000);
}

window.addEventListener('DOMContentLoaded', loadTheme);