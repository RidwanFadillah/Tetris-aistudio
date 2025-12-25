
import React from 'react';
import { ShapeType } from '../types';
import { PIECES, COLORS } from '../constants';

interface PiecePreviewProps {
  shape: ShapeType | null;
}

const PiecePreview: React.FC<PiecePreviewProps> = ({ shape }) => {
  if (!shape) return null;

  const matrix = PIECES[shape][0];
  const color = COLORS[shape];

  // Center pieces in the preview grid
  const gridWidth = shape === 'I' ? 4 : (shape === 'O' ? 2 : 3);
  const gridHeight = shape === 'I' ? 1 : (shape === 'O' ? 2 : 2);

  return (
    <div 
      className="grid gap-1" 
      style={{ 
        gridTemplateColumns: `repeat(${matrix[0].length}, 1fr)`,
        width: 'fit-content'
      }}
    >
      {matrix.map((row, r) => 
        row.map((val, c) => (
          <div 
            key={`${r}-${c}`} 
            className={`w-4 h-4 rounded-sm ${val !== 0 ? `${color} border border-white/20` : 'bg-transparent'}`}
          />
        ))
      )}
    </div>
  );
};

export default PiecePreview;
