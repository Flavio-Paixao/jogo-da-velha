const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "❌";
let isGameActive = true;

// Condições de vitória
const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Atualizar status
function updateStatus(message) {
  statusText.textContent = message;
}

// Checar vitória ou empate
function checkResult() {
  let roundWon = false;

  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    updateStatus(`Jogador ${currentPlayer} venceu! 🎉`);
    isGameActive = false;
    return;
  }

  if (!board.includes("")) {
    updateStatus("Empate! 😐");
    isGameActive = false;
  }
}

// Jogada
function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || !isGameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  checkResult();

  if (isGameActive) {
    currentPlayer = currentPlayer === "❌" ? "⭕" : "❌";
    updateStatus(`Turno: ${currentPlayer}`);
  }
}

// Reiniciar jogo
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  currentPlayer = "❌";
  cells.forEach(cell => cell.textContent = "");
  updateStatus(`Turno: ${currentPlayer}`);
}

// Eventos
cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
