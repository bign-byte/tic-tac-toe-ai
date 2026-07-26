(function (root) {
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  function getResult(board) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    return board.every(Boolean) ? { winner: "draw", line: [] } : null;
  }

  function minimax(board, maximizing, depth, cache) {
    const result = getResult(board);
    if (result) {
      if (result.winner === "O") return 10 - depth;
      if (result.winner === "X") return depth - 10;
      return 0;
    }

    const key = `${board.map(v => v || "-").join("")}:${maximizing}`;
    if (cache.has(key)) return cache.get(key);

    let best = maximizing ? -Infinity : Infinity;
    for (let i = 0; i < board.length; i += 1) {
      if (board[i]) continue;
      board[i] = maximizing ? "O" : "X";
      const score = minimax(board, !maximizing, depth + 1, cache);
      board[i] = "";
      best = maximizing ? Math.max(best, score) : Math.min(best, score);
    }
    cache.set(key, best);
    return best;
  }

  function findBestMove(board) {
    if (getResult(board)) return -1;
    let bestScore = -Infinity;
    let bestMove = -1;
    const preferredOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    const cache = new Map();

    for (const index of preferredOrder) {
      if (board[index]) continue;
      board[index] = "O";
      const score = minimax(board, false, 0, cache);
      board[index] = "";
      if (score > bestScore) {
        bestScore = score;
        bestMove = index;
      }
    }
    return bestMove;
  }

  const api = { WIN_LINES, getResult, findBestMove };
  root.TicTacToeAI = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
}(typeof window !== "undefined" ? window : globalThis));
