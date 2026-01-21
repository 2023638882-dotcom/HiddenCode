let currentLevel = '';
let currentPuzzleIndex = 0;

const puzzles = {
    easy: [
        { clue: "🔐 Clue: Reverse <strong>2487</strong>", code: "7842" },
        { clue: "🔐 Clue: First 3 digits of 12345", code: "123" },
        { clue: "🔐 Clue: Add 4 + 5", code: "9" }
    ],
    medium: [
        { clue: "🔐 Clue: Add digits of 1357 then reverse", code: "61" },
        { clue: "🔐 Clue: Multiply 6x3 then reverse digits", code: "81" },
        { clue: "🔐 Clue: Last 2 digits of 9876", code: "76" }
    ],
    hard: [
        { clue: "🔐 Clue: Multiply 7x6, subtract 10, reverse", code: "23" },
        { clue: "🔐 Clue: Sum of 12+15+8 then reverse", code: "51" },
        { clue: "🔐 Clue: First 2 prime numbers concatenated", code: "23" }
    ]
};

// Start game
function startGame(level) {
    currentLevel = level;
    currentPuzzleIndex = 0;
    document.querySelector('.puzzle-box').classList.remove('hidden');
    document.getElementById('door').classList.add('hidden');
    document.querySelector('.difficulty-box').style.display = 'none';
    loadPuzzle();
}

// Load current puzzle
function loadPuzzle() {
    const puzzle = puzzles[currentLevel][currentPuzzleIndex];
    document.getElementById('clueText').innerHTML = puzzle.clue;
    document.getElementById('codeInput').value = '';
    document.getElementById('message').textContent = '';
    document.getElementById('currentPuzzle').textContent = currentPuzzleIndex + 1;
    document.getElementById('totalPuzzles').textContent = puzzles[currentLevel].length;
}

// Check code
function checkCode() {
    const input = document.getElementById('codeInput').value.trim();
    const puzzle = puzzles[currentLevel][currentPuzzleIndex];
    const message = document.getElementById('message');

    if (input === puzzle.code) {
        currentPuzzleIndex++;
        if (currentPuzzleIndex >= puzzles[currentLevel].length) {
            document.getElementById('door').classList.remove('hidden');
            document.querySelector('.puzzle-box').classList.add('hidden');
        } else {
            message.textContent = "✅ Correct! Next puzzle...";
            message.style.color = '#00ff88';
            setTimeout(loadPuzzle, 1200);
        }
    } else if (input === '') {
        message.textContent = "❌ Please enter a code.";
        message.style.color = '#ff4d6d';
    } else {
        message.textContent = "❌ Wrong code. Try again!";
        message.style.color = '#ff4d6d';
    }
}
