window.onload = function () {
  document.getElementById("nameInput").value = localStorage.getItem("name") || "";
  document.getElementById("emailInput").value = localStorage.getItem("email") || "";
};

function saveChanges() {
  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();

  if(name && email) {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    window.location.href = "profile.html";
  } else {
    alert("⚠️ Please fill all fields before saving!");
  }
}
function goToMenu(){
    window.location.href="menu.html";
}
function goToTable(){
    window.location.href="tablebooking";
}
