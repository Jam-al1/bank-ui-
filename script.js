function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pin").value;

  if (u === "Jamal" && p === "1234") {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid demo credentials");
  }
}

function locked() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function goProfile() {
  window.location.href = "profile.html";
}

function goHome() {
  window.location.href = "dashboard.html";
}

function logout() {
  window.location.href = "index.html";
}