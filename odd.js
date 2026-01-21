// odd.js - Odd One Out Game (FIXED VERSION)

// -------------------- ELEMENTS --------------------
const startScreen = document.getElementById("startScreen");
const gameScreen  = document.getElementById("gameScreen");
const endModal    = document.getElementById("endModal");

const playerNameInput = document.getElementById("playerName");
const nameHint = document.getElementById("nameHint");
const btnStart = document.getElementById("btnStart");
const btnHow = document.getElementById("btnHow");
const howPanel = document.getElementById("howPanel");

const hudName  = document.getElementById("hudName");
const hudScore = document.getElementById("hudScore");
const hudLevel = document.getElementById("hudLevel");
const hudLives = document.getElementById("hudLives");
const hudTime  = document.getElementById("hudTime");

const btnQuit = document.getElementById("btnQuit");

const levelTitle = document.getElementById("levelTitle");
const levelDesc  = document.getElementById("levelDesc");
const grid = document.getElementById("grid");
const tip = document.getElementById("tip");

const endTitle = document.getElementById("endTitle");
const endSubtitle = document.getElementById("endSubtitle");
const sumName = document.getElementById("sumName");
const sumScore = document.getElementById("sumScore");
const sumLevel = document.getElementById("sumLevel");
const sumTime = document.getElementById("sumTime");
const sumEndedAt = document.getElementById("sumEndedAt");

const btnRestart = document.getElementById("btnRestart");
const btnBackHome = document.getElementById("btnBackHome");

// -------------------- GAME STATE --------------------
let playerName = "";
let score = 0;
let level = 1;
let lives = 3;

let timerId = null;
const TIME_LIMIT = 60;
let timeLeft = TIME_LIMIT;
let currentOddIndex = -1;

// -------------------- HELPERS --------------------
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const pad2 = n => String(n).padStart(2, "0");

function formatMMSS(sec){
  return `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`;
}

function nowPretty(){
  return new Date().toLocaleString("ms-MY", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

function shuffle(arr){
  for (let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// -------------------- LEVEL SETTINGS --------------------
function gridSizeForLevel(lv){
  if (lv <= 1) return 3;
  if (lv <= 3) return 4;
  if (lv === 4) return 5;
  return 6;
}

function cellPixelForGrid(n){
  if (n <= 3) return 92;
  if (n === 4) return 78;
  if (n === 5) return 66;
  return 58;
}

function levelMeta(lv){
  if (lv === 1) return {
    title: "Level 1",
    desc: "Find the different color",
    tip: "Easy mode"
  };
  if (lv === 2) return {
    title: "Level 2",
    desc: "Colors are very similar",
    tip: "Focus carefully"
  };
  if (lv === 3) return {
    title: "Level 3",
    desc: "Shape difference",
    tip: "Circle vs rounded square"
  };
  return {
    title: `Level ${lv}`,
    desc: "Very subtle difference",
    tip: "Rotation & size change"
  };
}

function makeStylesForLevel(lv){
  const hue = randomInt(0, 360);
  const sat = randomInt(65, 85);
  const light = randomInt(45, 58);

  const deltaBig = randomInt(60, 120);
  const deltaSmall = randomInt(8, 18);

  let normal = {
    color: `hsl(${hue} ${sat}% ${light}%)`,
    radius: 999,
    rotate: 0,
    scale: 1
  };

  let odd = { ...normal };

  if (lv === 1){
    odd.color = `hsl(${(hue + deltaBig) % 360} ${sat}% ${light}%)`;
  }
  else if (lv === 2){
    odd.color = `hsl(${(hue + deltaSmall) % 360} ${sat}% ${light}%)`;
  }
  else if (lv === 3){
    odd.color = `hsl(${(hue + deltaSmall) % 360} ${sat}% ${light}%)`;
    odd.radius = 26;
  }
  else {
    odd.color = `hsl(${(hue + deltaSmall) % 360} ${sat}% ${light}%)`;
    odd.rotate = randomInt(-20, 20);
    odd.scale = clamp(1 + randomInt(-6, 6) / 100, 0.9, 1.1);
    odd.radius = clamp(normal.radius + randomInt(-8, 8), 12, 36);
  }

  return { normal, odd };
}

// -------------------- GRID RENDER --------------------
function renderGrid(){
  const n = gridSizeForLevel(level);
  const total = n * n;
  currentOddIndex = randomInt(0, total - 1);

  const meta = levelMeta(level);
  levelTitle.textContent = meta.title;
  levelDesc.textContent = meta.desc;
  tip.textContent = meta.tip;

  const { normal, odd } = makeStylesForLevel(level);
  const size = cellPixelForGrid(n);

  grid.style.gridTemplateColumns = `repeat(${n}, ${size}px)`;
  grid.innerHTML = "";

  const indices = shuffle([...Array(total).keys()]);

  indices.forEach(i => {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.style.width = `${size}px`;
    cell.style.height = `${size}px`;

    const shape = document.createElement("div");
    shape.className = "shape";

    const style = i === currentOddIndex ? odd : normal;
    shape.style.background = style.color;
    shape.style.borderRadius = `${style.radius}px`;
    shape.style.transform = `rotate(${style.rotate}deg) scale(${style.scale})`;

    cell.appendChild(shape);
    cell.onclick = () => handlePick(i === currentOddIndex);
    grid.appendChild(cell);
  });
}

// -------------------- GAME FLOW --------------------
function updateHud(){
  hudName.textContent = playerName;
  hudScore.textContent = score;
  hudLevel.textContent = level;
  hudLives.textContent = lives;
}

function startTimer(){
  timeLeft = TIME_LIMIT;
  hudTime.textContent = formatMMSS(timeLeft);

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    hudTime.textContent = formatMMSS(Math.max(0, timeLeft));
    if (timeLeft <= 0) gameOver("time");
  }, 1000);
}

function startGame(){
  score = 0;
  level = 1;
  lives = 3;

  updateHud();
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  endModal.classList.add("hidden");

  startTimer();
  renderGrid();
}

function gameOver(reason){
  clearInterval(timerId);

  sumName.textContent = playerName;
  sumScore.textContent = score;
  sumLevel.textContent = level;
  sumTime.textContent = formatMMSS(TIME_LIMIT - timeLeft);
  sumEndedAt.textContent = nowPretty();

  endTitle.textContent =
    reason === "quit" ? "Quit Game" :
    reason === "time" ? "Time’s Up!" : "Game Over";

  endModal.classList.remove("hidden");
}

function handlePick(correct){
  if (correct){
    score++;
    level++;
  } else {
    lives--;
    if (lives <= 0) return gameOver("lose");
  }
  updateHud();
  renderGrid();
}

// -------------------- EVENTS --------------------
playerNameInput.oninput = () => {
  btnStart.disabled = !playerNameInput.value.trim();
  nameHint.textContent = btnStart.disabled
    ? "* must fill in to start"
    : "✔ READY!";
};

btnStart.onclick = () => {
  playerName = playerNameInput.value.trim();
  if (playerName) startGame();
};

btnQuit.onclick = () => gameOver("quit");
btnRestart.onclick = startGame;

btnBackHome.onclick = () => {
  clearInterval(timerId);
  gameScreen.classList.add("hidden");
  endModal.classList.add("hidden");
  startScreen.classList.remove("hidden");
};

// -------------------- HOW TO PLAY --------------------
btnHow.onclick = () => {
  howPanel.classList.toggle("hidden");
};
