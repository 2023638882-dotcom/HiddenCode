/* ================= SELECTOR ================= */
const notifBtn = document.querySelector('.notif-btn');
const notifPanel = document.querySelector('.notif-panel');

const friends = document.querySelectorAll('.friend');
const chatBox = document.querySelector('.chat-box');
const chatClose = document.querySelector('.close-chat');
const chatName = document.querySelector('.chat-header span');

const profileAvatar = document.querySelector('.avatar');
const profileModal = document.querySelector('.profile-modal');
const saveProfileBtn = document.querySelector('.save-btn');

const avatarInput = document.getElementById('avatarInput');
const avatarPreview = document.getElementById('avatarPreview');

const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');

/* LOGOUT (SPECIFIC) */
const logoutBtn = document.querySelector('.logout');
const logoutPopup = document.querySelector('.logout-popup');
const cancelLogout = logoutPopup?.querySelector('.cancel-btn');
const confirmLogout = logoutPopup?.querySelector('.confirm-btn');

const toast = document.querySelector('.toast');

const chatInput = document.querySelector('.chat-input input');
const chatSend = document.querySelector('.chat-input button');
const chatMessages = document.querySelector('.chat-messages');

const inviteBtn = document.getElementById('inviteBtn');

/* INVITE POPUP */
const invitePopup = document.querySelector('.invite-popup');
const inviteFrom = document.getElementById('inviteFrom');
const inviteGame = document.getElementById('inviteGame');
const acceptInvite = document.getElementById('acceptInvite');
const rejectInvite = document.getElementById('rejectInvite');


/* ================= NOTIFICATION ================= */
notifBtn?.addEventListener('click', () => {
  notifPanel.classList.toggle('active');
});


/* ================= CHAT OPEN ================= */
friends.forEach(friend => {
  friend.addEventListener('click', () => {
    chatBox.classList.add('active');
    chatName.innerText = friend.querySelector('.friend-name').innerText;
    chatInput.focus();
  });
});

chatClose?.addEventListener('click', () => {
  chatBox.classList.remove('active');
});


/* ================= PROFILE MODAL ================= */
profileAvatar?.addEventListener('click', () => {
  profileModal.classList.add('active');
});

profileModal?.addEventListener('click', e => {
  if (e.target === profileModal) {
    profileModal.classList.remove('active');
  }
});


/* ================= AVATAR UPLOAD ================= */
avatarInput?.addEventListener('change', () => {
  const file = avatarInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => avatarPreview.src = reader.result;
  reader.readAsDataURL(file);
});


/* ================= SAVE PROFILE ================= */
saveProfileBtn?.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();

  if (!username || !email) {
    showToast('⚠️ Please fill all fields');
    return;
  }

  localStorage.setItem('profile_name', username);
  localStorage.setItem('profile_email', email);
  localStorage.setItem('profile_avatar', avatarPreview.src);

  profileAvatar.src = avatarPreview.src;
  profileModal.classList.remove('active');
  showToast('✅ Profile Updated');
});


/* ================= LOAD PROFILE ================= */
window.addEventListener('load', () => {
  const name = localStorage.getItem('profile_name');
  const email = localStorage.getItem('profile_email');
  const avatar = localStorage.getItem('profile_avatar');

  if (name) usernameInput.value = name;
  if (email) emailInput.value = email;
  if (avatar) {
    avatarPreview.src = avatar;
    profileAvatar.src = avatar;
  }
});


/* ================= CHAT SEND ================= */
chatSend?.addEventListener('click', sendMsg);
chatInput?.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMsg();
});

function sendMsg() {
  const text = chatInput.value.trim();
  if (!text) return;

  const msg = document.createElement('div');
  msg.className = 'msg you';

  msg.innerHTML = `
    <div class="msg-bubble">${text}</div>
  `;

  chatMessages.appendChild(msg);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'msg friend';
    reply.innerHTML = `<div class="msg-bubble">👍</div>`;
    chatMessages.appendChild(reply);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 700);
}


/* ================= INVITE GAME POPUP ================= */
inviteBtn?.addEventListener('click', () => {
  inviteFrom.innerText = chatName.innerText;
  invitePopup.classList.add('active');
});

rejectInvite?.addEventListener('click', () => {
  invitePopup.classList.remove('active');
  showToast('❌ Invite Rejected');
});

acceptInvite?.addEventListener('click', () => {
  showToast('🎮 Joining game...');
  setTimeout(() => {
    window.location.href = inviteGame.value;
  }, 600);
});


/* ================= LOGOUT ================= */
logoutBtn?.addEventListener('click', () => {
  logoutPopup.classList.add('active');
});

cancelLogout?.addEventListener('click', () => {
  logoutPopup.classList.remove('active');
});

confirmLogout?.addEventListener('click', () => {
  document.body.classList.add('fade-out');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 600);
});


/* ================= TOAST ================= */
function showToast(msg) {
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
