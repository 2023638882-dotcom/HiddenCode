// AUTH TRANSITION + REDIRECT LOGIC
document.addEventListener("DOMContentLoaded", () => {

  const forms = document.querySelectorAll("form");
  const layout = document.querySelector(".auth-layout");

  forms.forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();

      // Play exit animation
      layout.classList.add("fade-out");

      // Decide redirect based on page
      setTimeout(() => {
        const page = window.location.pathname;

        if (page.includes("login")) {
          // LOGIN → DASHBOARD
          window.location.href = "dashboard.html";

        } else if (page.includes("register")) {
          // REGISTER → LOGIN
          window.location.href = "login.html";

        } else if (page.includes("forgot")) {
          // FORGOT → RESET
          window.location.href = "reset.html";

        } else if (page.includes("reset")) {
          // RESET → LOGIN
          window.location.href = "login.html";

        } else {
          // fallback
          window.location.href = "login.html";
        }

      }, 800); // match fade-out animation
    });
  });

});
