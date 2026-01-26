/* ================= HEADER DATE & TIME ================= */
function updateHeaderDateTime() {
  const now = new Date();
  const options = {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };

  const el = document.getElementById('header-datetime');
  if (el) el.textContent = now.toLocaleString('en-US', options);
}
setInterval(updateHeaderDateTime, 1000);
updateHeaderDateTime();


/* ================= BACK TO TOP ================= */
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* ================= HERO PARTICLES ================= */
const canvas = document.getElementById("particles-js");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.dx = Math.random() - 0.5;
      this.dy = Math.random() - 0.5;
      this.color = "#0ff";
    }
    update() {
      this.x += this.dx;
      this.y += this.dy;

      if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

      if (mouse.x && mouse.y) {
        const dist = Math.hypot(this.x - mouse.x, this.y - mouse.y);
        if (dist < 120) {
          this.x += (this.x - mouse.x) * 0.01;
          this.y += (this.y - mouse.y) * 0.01;
        }
      }
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = canvas.width / 10;
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  initParticles();
  animate();
}


/* ================= GAMES CAROUSEL ================= */
const track = document.getElementById("spotifyTrack");
const cards = document.querySelectorAll(".spotify-card");

if (track && cards.length) {
  let index = 0;
  const gap = 30;

  function updateCarousel() {
    cards.forEach(c => c.classList.remove("active"));
    cards[index].classList.add("active");

    const cardWidth = cards[0].offsetWidth + gap;
    const center = window.innerWidth / 2 - cardWidth / 2;
    track.style.transform = `translateX(${center - index * cardWidth}px)`;
  }

  setInterval(() => {
    index = (index + 1) % cards.length;
    updateCarousel();
  }, 3000);

  window.addEventListener("resize", updateCarousel);
  updateCarousel();
}


/* ================= LOGIN LOCK + UNLOCK ANIMATION ================= */
const isLoggedIn = localStorage.getItem("isLoggedIn");

// LOCK MODE
if (!isLoggedIn) {
  cards.forEach(card => {
    card.classList.add("locked");
  });
}

// UNLOCK MODE
if (isLoggedIn) {
  cards.forEach((card, i) => {
    if (card.classList.contains("locked")) {
      setTimeout(() => {
        card.classList.remove("locked");
        card.classList.add("unlocking");

        setTimeout(() => {
          card.classList.remove("unlocking");
        }, 900);

      }, i * 120);
    }
  });
}


/* ================= GAME CLICK HANDLER ================= */
cards.forEach(card => {
  card.addEventListener("click", () => {
    if (!localStorage.getItem("isLoggedIn")) {
      alert("🔒 Sila login atau register untuk main game");
      window.location.href = "login.html";
    } else {
      const game = card.dataset.game || "";
      window.location.href = `dashboard.html?game=${game}`;
    }
  });
});

const form = document.getElementById('contactForm');
const msgSent = document.getElementById('messageSent');

form.addEventListener('submit', function(e){
  e.preventDefault(); // prevent real form submission

  // Show message
  msgSent.classList.add('show');

  // Hide after 3 seconds
  setTimeout(() => {
    msgSent.classList.remove('show');
  }, 3000);

  // Optional: reset form
  form.reset();
});

/* ================= NAVBAR LOGIN / LOGOUT ================= */
const loginBtn = document.getElementById("loginBtn");
const username = localStorage.getItem("username");

if (loginBtn && username) {
  loginBtn.textContent = username + " (Logout)";
  loginBtn.href = "#";
  loginBtn.onclick = () => {
    localStorage.clear();
    window.location.reload();
  };
}

