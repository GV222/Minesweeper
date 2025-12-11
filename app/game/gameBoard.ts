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
// export function reavealAllAfterClick(x: number, y: number, board: GameBoardCell[][]) {

// }

// export function checkAroundCell(x: number, y: number, board: GameBoardCell[][]) {
//   for (let i = x - 1; i <= x + 1; i++) {
//     for (let j = y - 1; j <= y + 1; j++) {
//       if (i >= 0 && i < board.length && j >= 0 && j < board[i].length) {
//         if (!board[i][j].isRevealed && !board[i][j].isMine) {
//           return true;
//         }
//       }
//     }
//   }
//   return false;
// }

// export const checkNeighboursAndReveal = (startingX: number, startingY: number, board: GameBoardCell[][]) => {
//   for (let i = startingX - 1; i <= startingX + 1; i++) {
//     for (let j = startingY - 1; j <= startingY + 1; j++) {
//       if (i >= 0 && i < board.length && j >= 0 && j < board[i].length) {
//         if (!board[i][j].isMine) {
//           board[i][j].isRevealed = true;
//         }
//       }
//     }
//   }
//   return board;
// };
