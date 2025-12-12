"use client";
import { createGameBoard, winCondition } from "../game/gameBoard";
import { Cell } from "./cell";
import { useState } from "react";
import { aroundCellCount } from "../game/gameBoard";
import { revealCell } from "../game/gameBoard";

export const GameBoard = () => {
  const [board, setRevealed] = useState(createGameBoard(10, 10, 0.1));
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);
  const [firstClick, setFirstClick] = useState(true);
  const onClickCell = (rowIndex: number, colIndex: number) => {
    if (gameOver || board[rowIndex][colIndex].isRevealed) return;
    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    if (firstClick) {
      newBoard[rowIndex][colIndex].isMine = false;
      setFirstClick(false);
    }
    if (newBoard[rowIndex][colIndex].isMine) {
      setGameOver(true);
      newBoard[rowIndex][colIndex].isRevealed = true;
    } else {
      revealCell(newBoard, rowIndex, colIndex);
    }

    setRevealed(newBoard);

    if (winCondition(newBoard)) {
      setWin(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex flex-col items-center justify-center">
        {gameOver && "Game Over"}
        {win && "You Win"}
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="flex">
            {row.map((cell, colIndex) => (
              <Cell cellCountAround={aroundCellCount(rowIndex, colIndex, board)} key={colIndex} cell={cell} gameOver={gameOver} onClick={() => onClickCell(rowIndex, colIndex)} />
            ))}
          </div>
        ))}
      </div>
      <button
        className="cursor-pointer bg-gray-200 p-2 rounded text-black"
        onClick={() => {
          setRevealed(createGameBoard(10, 10, 0.5));
          setGameOver(false);
          setFirstClick(true);
          setWin(false);
        }}
      >
        New Game
      </button>
    </div>
  );
};
