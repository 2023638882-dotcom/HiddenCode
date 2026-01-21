/* ================= MEMORY CARD GAME JS FULL ================= */

// ---------- ELEMENTS ----------
const startScreen = document.getElementById("startScreen");
const app = document.getElementById("app");
const pickPvE = document.getElementById("pickPvE");
const pickPvP = document.getElementById("pickPvP");
const startBtn = document.getElementById("startBtn");
const sizeSelect = document.getElementById("sizeSelect");
const p1NameInput = document.getElementById("p1Name");
const p2NameInput = document.getElementById("p2Name");
const boardEl = document.getElementById("board");
const turnText = document.getElementById("turnText");
const p1ScoreEl = document.getElementById("p1Score");
const p2ScoreEl = document.getElementById("p2Score");
const p1Label = document.getElementById("p1Label");
const p2Label = document.getElementById("p2Label");
const pairsLeftEl = document.getElementById("pairsLeft");
const toast = document.getElementById("toast");

const restartBtn = document.getElementById("restartBtn");
const newBtn = document.getElementById("newBtn");
const backBtn = document.getElementById("backBtn");

// modal
const winModal = document.getElementById("winModal");
const winMsg = document.getElementById("winMsg");
const playAgainBtn = document.getElementById("playAgainBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

// sound
const bgm = document.getElementById("bgm");
const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");

// ---------- STATE ----------
let soundOn = false;
let mode = "pve"; // pve / pvp
let cols = 4, rows = 4;
let deck = [];
let state = {
  lock: false,
  first: null,
  second: null,
  matchedCount: 0,
  totalPairs: 0,
  turn: 1,
  p1: 0,
  p2: 0
};

const EMOJIS_16 = ["🍉","🍋","🍇","🍓","🍒","🍑","🥝","🍍"];
const EMOJIS_24 = ["🍉","🍋","🍇","🍓","🍒","🍑","🥝","🍍","🥑","🍔","🍟","🍕"];

// ---------- HELPERS ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = arr => arr.sort(()=>Math.random()-0.5);
const showToast = msg => toast.textContent = msg;

// ---------- SOUND ----------
function enableSound(){
  try{
    bgm.volume = 0.35;
    bgm.play();
    soundOn = true;
    soundIcon.textContent = "🔊";
  }catch{
    soundOn = false;
    soundIcon.textContent = "🔇";
  }
}
function disableSound(){
  bgm.pause();
  soundOn = false;
  soundIcon.textContent = "🔇";
}
soundBtn.onclick = ()=>soundOn ? disableSound() : enableSound();

// ---------- NAMES ----------
const getP1Name = () => p1NameInput.value.trim() || "Player 1";
const getP2Name = () => mode==="pve" ? "Robot" : (p2NameInput.value.trim() || "Player 2");
function updateLabels(){
  p1Label.textContent = getP1Name();
  p2Label.textContent = getP2Name();
}
function updateTurnUI(){
  turnText.textContent = state.turn===1 ? getP1Name() : getP2Name();
}

// ---------- BOARD ----------
function applyBoardLayout(){
  const val = Number(sizeSelect.value);
  if(val===6){ cols=6; rows=4; } 
  else if(val===8){ cols=6; rows=6; }
  else { cols=4; rows=4; }

  boardEl.style.setProperty("--cols", cols);
  boardEl.style.setProperty("--rows", rows);

  // set cell size dynamically
  const boardWidth = boardEl.clientWidth;
  const cellSize = Math.floor((boardWidth - (cols-1)*10)/cols) + "px";
  boardEl.style.setProperty("--cell", cellSize);
}

function buildDeck(){
  const total = cols*rows;
  const pairs = total/2;
  const emojis = total===24 ? EMOJIS_24 : EMOJIS_16;
  const pick = shuffle(emojis.slice()).slice(0,pairs);
  deck = shuffle([...pick, ...pick]).map((v,i)=>({id:i,value:v}));
  state.totalPairs = pairs;
  state.matchedCount = 0;
  pairsLeftEl.textContent = pairs;
}

function render(){
  boardEl.innerHTML = "";
  deck.forEach(c=>{
    const btn = document.createElement("button");
    btn.className = "card";
    btn.dataset.id = c.id;
    btn.innerHTML = `
      <div class="inner">
        <div class="face front"></div>
        <div class="face back">${c.value}</div>
      </div>
    `;
    btn.onclick = ()=>onCardClick(c.id);
    boardEl.appendChild(btn);
  });
}

// ---------- GAME LOGIC ----------
function resetState(){
  state.lock = false;
  state.first = null;
  state.second = null;
  state.matchedCount = 0;
  state.turn = 1;
  state.p1 = 0;
  state.p2 = 0;
  updateLabels();
  updateTurnUI();
  p1ScoreEl.textContent = "0";
  p2ScoreEl.textContent = "0";
  showToast("");
}

function endIfDone(){
  const left = state.totalPairs - state.matchedCount;
  pairsLeftEl.textContent = left;
  if(left===0){
    let winner = "It's a draw!";
    if(state.p1 > state.p2) winner = `${getP1Name()} wins!`;
    if(state.p2 > state.p1) winner = `${getP2Name()} wins!`;
    winMsg.innerHTML = `<strong>${winner}</strong>`;
    winModal.classList.add("show");
    return true;
  }
  return false;
}

function onCardClick(id){
  if(state.lock) return;
  const card = boardEl.querySelector(`[data-id="${id}"]`);
  if(card.classList.contains("flipped")) return;
  card.classList.add("flipped");

  if(state.first === null){
    state.first = id;
    return;
  }

  state.second = id;
  state.lock = true;

  setTimeout(()=>{
    const a = deck[state.first].value;
    const b = deck[state.second].value;

    if(a===b){
      document.querySelectorAll(`[data-id="${state.first}"],[data-id="${state.second}"]`)
        .forEach(c=>c.classList.add("matched"));
      state.matchedCount++;
      state.turn===1 ? state.p1++ : state.p2++;
    } else {
      document.querySelectorAll(`[data-id="${state.first}"],[data-id="${state.second}"]`)
        .forEach(c=>c.classList.remove("flipped"));
      state.turn = state.turn===1 ? 2 : 1;
    }

    p1ScoreEl.textContent = state.p1;
    p2ScoreEl.textContent = state.p2;
    updateTurnUI();
    state.first = state.second = null;
    state.lock = false;
    endIfDone();
  },500);
}

// ---------- MENU & START ----------
function startGame(){
  startScreen.style.display = "none";
  app.classList.add("show");
  applyBoardLayout(); 
  buildDeck();
  render(); 
  resetState();
}

// PvE / PvP toggle
pickPvE.onclick = ()=>{
  mode="pve";
  p2NameInput.disabled = true;
  p2NameInput.value="Robot";
};
pickPvP.onclick = ()=>{
  mode="pvp";
  p2NameInput.disabled = false;
  p2NameInput.value="";
};

// Start game
startBtn.onclick = ()=>{
  if(!p1NameInput.value.trim()){ alert("Enter Player 1"); return; }
  if(mode==="pvp" && !p2NameInput.value.trim()){ alert("Enter Player 2"); return; }
  if(!soundOn) enableSound();
  startGame();
};

// Modal buttons
closeModalBtn.onclick = ()=> winModal.classList.remove("show");
playAgainBtn.onclick = ()=> { winModal.classList.remove("show"); startGame(); };

// Board size change
sizeSelect.onchange = ()=>applyBoardLayout();

// ---------- NEW MENU BUTTONS ----------
restartBtn.onclick = ()=> {
  buildDeck();
  render();
  resetState();
};

newBtn.onclick = ()=> {
  startScreen.style.display = "grid";
  app.classList.remove("show");
  resetState();
};

backBtn.onclick = ()=> {
  startScreen.style.display = "grid";
  app.classList.remove("show");
  resetState();
};




