
import React from 'react';
import { BoardMatrix, Piece, GameStatus } from '../types';
import { ROWS, COLS } from '../constants';

interface TetrisGridProps {
  board: BoardMatrix;
  currentPiece: Piece | null;
  status: GameStatus;
}

const TetrisGrid: React.FC<TetrisGridProps> = ({ board, currentPiece, status }) => {
  // Create a display board that combines fixed pieces and current falling piece
  const displayBoard = board.map(row => [...row]);

  if (currentPiece && status === GameStatus.PLAYING) {
    currentPiece.matrix.forEach((row, r) => {
      row.forEach((value, c) => {
        if (value !== 0) {
          const y = currentPiece.position.y + r;
          const x = currentPiece.position.x + c;
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            displayBoard[y][x] = currentPiece.color;
          }
        }
      });
    });
  }

  return (
    <div className="grid grid-cols-10 grid-rows-20 w-full h-full gap-[1px] bg-[#1e2937]">
      {displayBoard.map((row, r) => 
        row.map((cell, c) => (
          <div 
            key={`${r}-${c}`}
            className={`w-full h-full rounded-[1px] transition-colors duration-100 ${
              cell ? `${cell} border border-white/20 shadow-inner` : 'bg-[#0f172a]'
            }`}
          >
            {/* Shading/Depth Effect for filled cells */}
            {cell && (
              <div className="w-full h-full bg-gradient-to-br from-white/10 to-black/20"></div>
            )}
          </div>
        ))
      )}
      
      {/* Styles for Tetrominoes */}
      <style>{`
        .piece-cyan { background-color: #06b6d4; }
        .piece-yellow { background-color: #eab308; }
        .piece-purple { background-color: #a855f7; }
        .piece-green { background-color: #22c55e; }
        .piece-red { background-color: #ef4444; }
        .piece-blue { background-color: #3b82f6; }
        .piece-orange { background-color: #f97316; }
      `}</style>
    </div>
  );
};

export default TetrisGrid;
