import { useState } from "react";
import { GameBoardCell } from "../types/gameBoard";

interface CellProps {
  cell: GameBoardCell;
  gameOver: boolean;
  cellCountAround: number;
  onClick: () => void;
}

export const Cell = ({ cell, gameOver, cellCountAround, onClick }: CellProps) => {
  return (
    <div className={`w-10 h-10 border border-gray-200 flex items-center justify-center text-black ${gameOver ? "cursor-not-allowed" : "cursor-pointer"} ${cell.isRevealed ? "bg-gray-200" : ""}`} onClick={onClick}>
      {cell.isRevealed && cell.isMine && "💣"}
      {cell.isRevealed && !cell.isMine && cellCountAround !== 0 && cellCountAround}
      {!cell.isRevealed && " "}
    </div>
  );
};
