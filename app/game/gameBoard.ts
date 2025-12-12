import { GameBoardCell } from "../types/gameBoard";

export function createGameBoard(x: number, y: number, minesPercentage: number) {
  let board: GameBoardCell[][] = [];
  for (let i = 0; i < x; i++) {
    board[i] = [];
    for (let j = 0; j < y; j++) {
      let random = Math.random();
      if (random < minesPercentage) {
        board[i][j] = { isMine: true, isRevealed: false };
      } else {
        board[i][j] = { isMine: false, isRevealed: false };
      }
    }
  }
  return board;
}

export function aroundCellCount(x: number, y: number, board: GameBoardCell[][]) {
  let count = 0;
  for (let i = x - 1; i <= x + 1; i++) {
    for (let j = y - 1; j <= y + 1; j++) {
      if (i >= 0 && i < board.length && j >= 0 && j < board[i].length) {
        if (board[i][j].isMine) {
          count++;
        }
      }
    }
  }
  return count;
}

export function winCondition(board: GameBoardCell[][]) {
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (!board[i][j].isMine && !board[i][j].isRevealed) {
        return false;
      }
    }
  }
  return true;
}

export function revealCell(tempBoard: GameBoardCell[][], rowIndex: number, colIndex: number) {
  if (rowIndex < 0 || rowIndex >= tempBoard.length || colIndex < 0 || colIndex >= tempBoard[rowIndex].length) return;
  if (tempBoard[rowIndex][colIndex].isMine) return;
  if (tempBoard[rowIndex][colIndex].isRevealed) return;
  tempBoard[rowIndex][colIndex].isRevealed = true;
  revealCell(tempBoard, rowIndex + 1, colIndex);
  revealCell(tempBoard, rowIndex - 1, colIndex);
  revealCell(tempBoard, rowIndex, colIndex + 1);
  revealCell(tempBoard, rowIndex, colIndex - 1);
}
