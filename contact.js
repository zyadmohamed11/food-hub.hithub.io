let currentRating = 0;

function rate(num) {
    currentRating = num;
    var labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    document.getElementById('ratingText').textContent = labels[num] + ' (' + num + '/5)';

    var stars = document.querySelectorAll('#starsRow span');
    stars.forEach(function(star, index) {
        star.classList.toggle('active', index < num);
    });

    document.getElementById('err-rating').textContent = '';
}

function setTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
    localStorage.setItem('foodhub-theme', theme);
    document.getElementById('btnDark').classList.toggle('active-theme', theme === 'dark');
    document.getElementById('btnLight').classList.toggle('active-theme', theme === 'light');
}

function loadTheme() {
    var saved = localStorage.getItem('foodhub-theme');
    if (saved) {
        setTheme(saved);
    } else {
        document.getElementById('btnDark').classList.add('active-theme');
    }
}

function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(id, msg) {
    document.getElementById('err-' + id).textContent = msg;
    var field = document.getElementById('f' + id);
    if (field) field.style.borderColor = '#e84040';
}

function clearError(id) {
    document.getElementById('err-' + id).textContent = '';
    var field = document.getElementById('f' + id);
    if (field) field.style.borderColor = '';
}

function submitFeedback() {
    var name    = document.getElementById('fname').value.trim();
    var email   = document.getElementById('femail').value.trim();
    var subject = document.getElementById('fsubject').value;
    var message = document.getElementById('fmessage').value.trim();

    clearError('fname');
    clearError('femail');
    clearError('fsubject');
    clearError('fmessage');
    document.getElementById('err-rating').textContent = '';

    var valid = true;

    if (name.length < 3 || !isNaN(name)) {
        showError('fname', 'Name must be at least 3 characters.');
        valid = false;
    }
    if (!validateEmail(email)) {
        showError('femail', 'Enter a valid email address.');
        valid = false;
    }
    if (!subject) {
        showError('fsubject', 'Please select a subject.');
        valid = false;
    }
    if (message.length < 10) {
        showError('fmessage', 'Message must be at least 10 characters.');
        valid = false;
    }
    if (currentRating === 0) {
        document.getElementById('err-rating').textContent = 'Please select a rating.';
        valid = false;
    }

    if (!valid) return;

    var entry = { name: name, email: email, subject: subject, message: message, rating: currentRating };
    var all = JSON.parse(localStorage.getItem('foodhub-feedback') || '[]');
    all.push(entry);
    localStorage.setItem('foodhub-feedback', JSON.stringify(all));

    sessionStorage.setItem('foodhub-last-feedback', JSON.stringify(entry));

    var stars = '★'.repeat(currentRating) + '☆'.repeat(5 - currentRating);
    var tbody = document.getElementById('feedbackTableBody');
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + name + '</td><td>' + subject + '</td><td>' + stars + '</td>';
    tbody.insertBefore(tr, tbody.firstChild);

    document.getElementById('fname').value = '';
    document.getElementById('femail').value = '';
    document.getElementById('fsubject').value = '';
    document.getElementById('fmessage').value = '';
    currentRating = 0;
    document.querySelectorAll('#starsRow span').forEach(function(s) { s.classList.remove('active'); });
    document.getElementById('ratingText').textContent = 'No rating selected';

    var success = document.getElementById('formSuccess');
    success.style.display = 'block';
    setTimeout(function() { success.style.display = 'none'; }, 4000);
}

window.addEventListener('DOMContentLoaded', function() {
    loadTheme();
});