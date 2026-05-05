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

function showAuth(type) {
  const isLogin = type === 'login';

  document.getElementById('loginFormSection').classList.toggle('hidden', !isLogin);
  document.getElementById('signupFormSection').classList.toggle('hidden', isLogin);

  document.getElementById('tabLogin').classList.toggle('active', isLogin);
  document.getElementById('tabSignup').classList.toggle('active', !isLogin);

  document.getElementById('authTitle').textContent = isLogin ? 'Welcome Back' : 'Join the Hub';
  document.getElementById('authSub').textContent = isLogin 
    ? 'Access your orders, favorites, and rewards' 
    : 'Start your journey with Food Hub++ today';
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  if(!email) return alert("Please enter your email");
  
  document.getElementById('authSuccess').textContent = "Login Successful! Redirecting...";
  document.getElementById('authSuccess').style.display = "block";
  
  setTimeout(() => { window.location.href = 'index.html'; }, 2000);
}

function handleSignup() {
  const name = document.getElementById('regName').value;
  if(name.length < 3) return alert("Please enter a valid name");

  document.getElementById('authSuccess').textContent = "Account Created! Welcome to the family.";
  document.getElementById('authSuccess').style.display = "block";
  
  setTimeout(() => { showAuth('login'); }, 2000);
}

window.addEventListener('DOMContentLoaded', loadTheme);