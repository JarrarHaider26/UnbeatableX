export const PLAYER = 'X';
export const AI = 'O';
export type Board = (string | null)[];

// Winning combinations
const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],           // diagonals
];

export function checkWinner(board: Board): { winner: string; line: number[] } | null {
  for (let i = 0; i < winningCombos.length; i++) {
    const [a, b, c] = winningCombos[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as string, line: winningCombos[i] };
    }
  }
  return null;
}

export function isBoardFull(board: Board): boolean {
  return board.every(cell => cell !== null);
}

function getScore(board: Board, maximizingPlayer: string): number {
  const winnerInfo = checkWinner(board);
  if (winnerInfo) {
    if (winnerInfo.winner === maximizingPlayer) {
      return 10;
    } else {
      return -10;
    }
  }
  if (isBoardFull(board)) {
    return 0;
  }
  return 0;
}

function minimax(board: (string | null)[], depth: number, alpha: number, beta: number, isMaximizing: boolean, maximizingPlayer: string): { score: number; index: number } {
  const availableMoves = board.reduce((acc: number[], cell, index) => {
    if (cell === null) {
      acc.push(index);
    }
    return acc;
  }, []);

  const score = getScore(board, maximizingPlayer);

  if (score === 10) return { score: score - depth, index: -1 };
  if (score === -10) return { score: score + depth, index: -1 };
  if (availableMoves.length === 0) return { score: 0, index: -1 };

  let bestMove = -1;
  let bestScore = isMaximizing ? -Infinity : Infinity;

  for (const move of availableMoves) {
    const tempBoard = [...board];
    tempBoard[move] = isMaximizing ? maximizingPlayer : (maximizingPlayer === 'X' ? 'O' : 'X');

    const result = minimax(tempBoard, depth + 1, alpha, beta, !isMaximizing, maximizingPlayer);

    if (isMaximizing) {
      if (result.score > bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
      alpha = Math.max(alpha, result.score);
    } else {
      if (result.score < bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
      beta = Math.min(beta, result.score);
    }

    if (beta <= alpha) {
      break; 
    }
  }

  return { score: bestScore, index: bestMove };
}

export function getAIMove(board: Board, maximizingPlayer: string): number {
  const { index } = minimax(board, 0, -Infinity, Infinity, true, maximizingPlayer);
  return index;
}
