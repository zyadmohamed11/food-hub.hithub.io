function goToMenu(){
    window.location.href="menu.html";
}
function goToTable(){
    window.location.href="booking.html";
}
function setTheme(theme) {
if (theme === 'light') {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme')
} else {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
}
    localStorage.setItem('foodhub-theme', theme);
    document.getElementById('btnDark').classList.toggle('active-theme', theme === 'dark');
    document.getElementById('btnLight').classList.toggle('active-theme', theme === 'light');
    window.onload = loadTheme;
}
function loadTheme() {
    const saved = localStorage.getItem('foodhub-theme') || 'dark';
    setTheme(saved);
}
window.addEventListener("DOMContentLoaded", loadTheme);