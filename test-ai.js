const assert = require("assert");
const { getResult, findBestMove } = require("./ai.js");

assert.deepStrictEqual(getResult(["X", "X", "X", "", "", "", "", "", ""]).winner, "X");
assert.strictEqual(getResult(["X", "O", "X", "X", "O", "O", "O", "X", "X"]).winner, "draw");
assert.strictEqual(findBestMove(["O", "O", "", "X", "X", "", "", "", ""]), 2, "AI should take a winning move");
assert.strictEqual(findBestMove(["X", "X", "", "O", "", "", "", "", ""]), 2, "AI should block an immediate loss");

function canHumanForceWin(board, turn) {
  const result = getResult(board);
  if (result) return result.winner === "X";

  if (turn === "O") {
    const move = findBestMove(board.slice());
    board[move] = "O";
    const outcome = canHumanForceWin(board, "X");
    board[move] = "";
    return outcome;
  }

  for (let i = 0; i < board.length; i += 1) {
    if (board[i]) continue;
    board[i] = "X";
    const outcome = canHumanForceWin(board, "O");
    board[i] = "";
    if (outcome) return true;
  }
  return false;
}

assert.strictEqual(canHumanForceWin(Array(9).fill(""), "X"), false, "Human must not be able to force a win");
console.log("AI tests passed: win detection, draw detection, tactical play, and exhaustive unbeatable check.");
