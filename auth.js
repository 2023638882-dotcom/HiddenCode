function login() {
  const username = document.getElementById("user").value.trim();
  const password = document.getElementById("pass").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  errorMsg.textContent = "";

  if (!username || !password) {
    errorMsg.textContent = "⚠️ Please fill all fields";
    return;
  }

  // demo system
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("username", username);

  errorMsg.style.color = "#0ff";
  errorMsg.textContent = "✅ Login successful!";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 800);
}

/* ================= REGISTER ================= */
function register() {
  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  errorMsg.textContent = "";

  if (!username || !password) {
    errorMsg.textContent = "⚠️ Please fill all fields";
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("username", username);

  errorMsg.style.color = "#0ff";
  errorMsg.textContent = "✅ Account created!";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 800);
}
