const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X"; // Human
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function renderBoard() {
  board.innerHTML = "";
  gameState.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.dataset.index = index;
    div.textContent = cell;
    div.addEventListener("click", handleCellClick);
    board.appendChild(div);
  });
}

function handleCellClick(e) {
  const index = parseInt(e.target.dataset.index);
  if (gameState[index] !== "" || !gameActive || currentPlayer !== "X") return;

  gameState[index] = "X";
  currentPlayer = "O";
  updateGame();

  if (gameActive) {
    setTimeout(aiMove, 500); // Delay for realism
  }
}

// AI with 70% smart (Minimax), 30% random
function aiMove() {
  let aiIndex;
  const randomChance = Math.random();

  if (randomChance < 0.7) {
    aiIndex = getBestMove(); // Smart move
  } else {
    // Random move
    const emptyIndices = gameState
      .map((val, idx) => (val === "" ? idx : null))
      .filter(val => val !== null);
    aiIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  }

  if (aiIndex !== undefined) {
    gameState[aiIndex] = "O";
    currentPlayer = "X";
    updateGame();
  }
}

// Minimax (perfect move finder)
function getBestMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < gameState.length; i++) {
    if (gameState[i] === "") {
      gameState[i] = "O";
      let score = minimax(gameState, 0, false);
      gameState[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  return move;
}

// Minimax algorithm
function minimax(boardState, depth, isMaximizing) {
  const result = checkWinner();
  if (result !== null) {
    const scores = { X: -10, O: 10, draw: 0 };
    return scores[result];
  }

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = "O";
        let score = minimax(boardState, depth + 1, false);
        boardState[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = "X";
        let score = minimax(boardState, depth + 1, true);
        boardState[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      return gameState[a];
    }
  }

  if (!gameState.includes("")) return "draw";

  return null;
}

function updateGame() {
  renderBoard();

  const winner = checkWinner();
  if (winner) {
    statusText.textContent =
      winner === "draw"
        ? "It's a Draw!"
        : winner === "X"
        ? "🎉 You Win!"
        : "💻 AI Wins!";
    gameActive = false;
    return;
  }

  statusText.textContent = currentPlayer === "X" ? "Your Turn (X)" : "AI Thinking...";
}

function resetGame() {
  currentPlayer = "X";
  gameActive = true;
  gameState = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = "Your Turn (X)";
  renderBoard();
}

resetBtn.addEventListener("click", resetGame);
renderBoard();