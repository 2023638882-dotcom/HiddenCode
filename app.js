// app.js

// ===== LOGOUT FUNCTION =====
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', () => {
    // Clear session/local storage (jika ada simpan login info)
    localStorage.clear();
    sessionStorage.clear();

    // Redirect ke login page
    window.location.href = 'login.html';
});

// ===== GAME MODAL =====
const gameCards = document.querySelectorAll('.game-card');
const modal = document.getElementById('modal');
const gameFrame = document.getElementById('gameFrame');
const launcher = document.getElementById('launcher');
const exitBtn = document.getElementById('exitBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const toast = document.getElementById('toast');

gameCards.forEach(card => {
    card.addEventListener('click', () => {
        const gameUrl = card.getAttribute('data-url');

        // Show launcher first
        launcher.style.display = 'flex';
        
        setTimeout(() => {
            launcher.style.display = 'none';
            modal.style.display = 'flex';
            gameFrame.src = gameUrl;
        }, 1500); // 1.5s loading
    });
});

// ===== EXIT GAME =====
exitBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    gameFrame.src = ''; // stop game
});

// ===== FULLSCREEN GAME =====
fullscreenBtn.addEventListener('click', () => {
    if (gameFrame.requestFullscreen) {
        gameFrame.requestFullscreen();
    } else if (gameFrame.webkitRequestFullscreen) { /* Safari */
        gameFrame.webkitRequestFullscreen();
    } else if (gameFrame.msRequestFullscreen) { /* IE11 */
        gameFrame.msRequestFullscreen();
    }
});

// ===== SAVE PROGRESS (dummy example) =====
function saveProgress(gameId, percent) {
    localStorage.setItem(`progress-${gameId}`, percent);
    
    // Update UI
    const progEl = document.getElementById(`prog-${gameId}`);
    if (progEl) progEl.textContent = `Progress: ${percent}%`;

    // Show toast
    toast.textContent = 'Progress Saved';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// ===== LOAD SAVED PROGRESS =====
gameCards.forEach(card => {
    const gameId = card.getAttribute('data-id');
    const saved = localStorage.getItem(`progress-${gameId}`);
    if (saved) {
        const progEl = document.getElementById(`prog-${gameId}`);
        if (progEl) progEl.textContent = `Progress: ${saved}%`;
    }
});

// ===== TOAST CSS (optional, if belum ada) =====
// Tambah class .show di CSS:
// .toast { opacity: 0; transition: 0.5s; position: fixed; bottom: 20px; right: 20px; }
// .toast.show { opacity: 1; }

