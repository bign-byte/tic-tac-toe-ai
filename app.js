const { getResult, findBestMove } = window.TicTacToeAI;

const cells = [...document.querySelectorAll(".cell")];
const modeButtons = [...document.querySelectorAll(".mode-button")];
const title = document.querySelector("#game-title");
const subtitle = document.querySelector("#status-subtitle");
const opponentLabel = document.querySelector("#opponent-label");
const scoreElements = {
  X: document.querySelector("#score-x"),
  O: document.querySelector("#score-o"),
  draw: document.querySelector("#score-draw")
};

let board = Array(9).fill("");
let mode = "ai";
let currentPlayer = "X";
let isLocked = false;
let gameOver = false;
let aiTimer;
const scores = { X: 0, O: 0, draw: 0 };

function setStatus(heading, detail) {
  title.textContent = heading;
  subtitle.textContent = detail;
}

function render() {
  cells.forEach((cell, index) => {
    cell.textContent = board[index];
    cell.classList.toggle("x", board[index] === "X");
    cell.classList.toggle("o", board[index] === "O");
    cell.disabled = Boolean(board[index]) || isLocked || gameOver;
    cell.setAttribute("aria-label", `${cell.dataset.baseLabel || cell.getAttribute("aria-label")}${board[index] ? `, ${board[index]}` : ""}`);
  });
}

cells.forEach(cell => { cell.dataset.baseLabel = cell.getAttribute("aria-label"); });

function finishRound(result) {
  gameOver = true;
  scores[result.winner] += 1;
  scoreElements[result.winner].textContent = scores[result.winner];

  if (result.winner === "draw") {
    setStatus("Berabere!", "Dengeler bozulmadı. Bir tur daha?");
  } else {
    result.line.forEach(index => cells[index].classList.add("winner"));
    const humanWon = result.winner === "X";
    setStatus(
      humanWon ? "Harika hamle!" : mode === "ai" ? "Yapay zekâ kazandı" : "O kazandı",
      humanWon ? "Üçlüyü tamamladın." : mode === "ai" ? "Minimax bu turu aldı." : "Üçlü tamamlandı."
    );
  }
  render();
}

function evaluate() {
  const result = getResult(board);
  if (result) {
    finishRound(result);
    return true;
  }
  return false;
}

function makeAiMove() {
  if (gameOver || mode !== "ai") return;
  const move = findBestMove(board.slice());
  if (move >= 0) board[move] = "O";
  isLocked = false;
  if (!evaluate()) setStatus("Sıra sende", "Rakibin hamlesini yaptı.");
  render();
}

function play(index) {
  if (board[index] || isLocked || gameOver) return;
  board[index] = currentPlayer;
  if (evaluate()) return;

  if (mode === "ai") {
    isLocked = true;
    setStatus("AI düşünüyor…", "En iyi hamle hesaplanıyor.");
    render();
    aiTimer = window.setTimeout(makeAiMove, 340);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    setStatus(`Sıra ${currentPlayer}'de`, `${currentPlayer} için bir kare seç.`);
    render();
  }
}

function newRound() {
  window.clearTimeout(aiTimer);
  board = Array(9).fill("");
  currentPlayer = "X";
  isLocked = false;
  gameOver = false;
  cells.forEach(cell => cell.classList.remove("winner", "x", "o"));
  setStatus("Sıra sende", "Bir kare seçerek başla.");
  render();
}

function resetAll() {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  Object.entries(scoreElements).forEach(([key, element]) => { element.textContent = scores[key]; });
  newRound();
}

cells.forEach(cell => cell.addEventListener("click", () => play(Number(cell.dataset.index))));
document.querySelector("#new-round").addEventListener("click", newRound);
document.querySelector("#reset-all").addEventListener("click", resetAll);

modeButtons.forEach(button => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    modeButtons.forEach(item => item.classList.toggle("active", item === button));
    opponentLabel.textContent = mode === "ai" ? "AI · O" : "Oyuncu 2 · O";
    newRound();
  });
});

document.addEventListener("keydown", event => {
  if (event.key.toLowerCase() === "r") newRound();
});

render();
