function goToMenu(){
    window.location.href="menu.html";
}
function goToTable(){
    window.location.href="tablebooking";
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
window.onload = function() {
  const savedTheme = localStorage.getItem('foodhub-theme');
  if (savedTheme) setTheme(savedTheme);

  const storedName = localStorage.getItem("name") || "Guest User";
  const storedEmail = localStorage.getItem("email") || "No Email Provided";

  const nameDisplay = document.getElementById("displayName");
  const emailDisplay = document.getElementById("displayEmail");

  if (nameDisplay) nameDisplay.innerText = storedName;
  if (emailDisplay) emailDisplay.innerText = storedEmail;
};