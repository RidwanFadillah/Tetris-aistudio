
import { useState, useEffect, useCallback, useRef } from 'react';
import { BoardMatrix, Piece, ShapeType, GameStatus } from '../types';
import { COLS, ROWS, PIECES, COLORS, INITIAL_LEVEL, LINES_PER_LEVEL } from '../constants';

const createEmptyBoard = (): BoardMatrix => 
  Array.from({ length: ROWS }, () => Array(COLS).fill(null));

const getRandomShape = (): ShapeType => {
  const shapes: ShapeType[] = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];
  return shapes[Math.floor(Math.random() * shapes.length)];
};

export const useTetris = () => {
  const [board, setBoard] = useState<BoardMatrix>(createEmptyBoard());
  const [currentPiece, setCurrentPiece] = useState<Piece | null>(null);
  const [nextPieces, setNextPieces] = useState<ShapeType[]>([]);
  const [holdPiece, setHoldPiece] = useState<ShapeType | null>(null);
  const [canHold, setCanHold] = useState(true);
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [level, setLevel] = useState(INITIAL_LEVEL);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [topScore, setTopScore] = useState(() => {
    const saved = localStorage.getItem('tetris-top-score');
    return saved ? parseInt(saved) : 0;
  });

  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const dropCounterRef = useRef<number>(0);

  const spawnPiece = useCallback((shape?: ShapeType) => {
    const s = shape || nextPieces[0];
    const newNext = [...nextPieces.slice(1), getRandomShape()];
    if (!shape) setNextPieces(newNext);

    const piece: Piece = {
      shape: s,
      position: { x: Math.floor(COLS / 2) - Math.floor(PIECES[s][0][0].length / 2), y: 0 },
      rotation: 0,
      matrix: PIECES[s][0],
      color: COLORS[s],
    };

    if (checkCollision(piece.position.x, piece.position.y, piece.matrix, board)) {
      setStatus(GameStatus.GAME_OVER);
      return false;
    }

    setCurrentPiece(piece);
    setCanHold(true);
    return true;
  }, [nextPieces, board]);

  const checkCollision = (x: number, y: number, matrix: number[][], currentBoard: BoardMatrix) => {
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix[r].length; c++) {
        if (matrix[r][c] !== 0) {
          const newX = x + c;
          const newY = y + r;
          if (
            newX < 0 || 
            newX >= COLS || 
            newY >= ROWS || 
            (newY >= 0 && currentBoard[newY][newX] !== null)
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const mergeBoard = useCallback((piece: Piece) => {
    const newBoard = board.map(row => [...row]);
    piece.matrix.forEach((row, r) => {
      row.forEach((value, c) => {
        if (value !== 0) {
          const y = piece.position.y + r;
          const x = piece.position.x + c;
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            newBoard[y][x] = piece.color;
          }
        }
      });
    });

    // Clear lines
    let clearedLines = 0;
    const filteredBoard = newBoard.filter(row => {
      const isFull = row.every(cell => cell !== null);
      if (isFull) clearedLines++;
      return !isFull;
    });

    while (filteredBoard.length < ROWS) {
      filteredBoard.unshift(Array(COLS).fill(null));
    }

    if (clearedLines > 0) {
      const points = [0, 100, 300, 500, 800][clearedLines] * level;
      setScore(prev => prev + points);
      setLines(prev => {
        const nextLines = prev + clearedLines;
        if (Math.floor(nextLines / LINES_PER_LEVEL) > Math.floor(prev / LINES_PER_LEVEL)) {
          setLevel(l => l + 1);
        }
        return nextLines;
      });
    }

    setBoard(filteredBoard);
    spawnPiece();
  }, [board, level, spawnPiece]);

  const rotate = useCallback(() => {
    if (!currentPiece || status !== GameStatus.PLAYING) return;
    const nextRotation = (currentPiece.rotation + 1) % PIECES[currentPiece.shape].length;
    const nextMatrix = PIECES[currentPiece.shape][nextRotation];
    
    // Basic wall kick
    let nextX = currentPiece.position.x;
    if (nextX + nextMatrix[0].length > COLS) {
        nextX = COLS - nextMatrix[0].length;
    }
    if (nextX < 0) nextX = 0;

    if (!checkCollision(nextX, currentPiece.position.y, nextMatrix, board)) {
      setCurrentPiece({
        ...currentPiece,
        position: { ...currentPiece.position, x: nextX },
        rotation: nextRotation,
        matrix: nextMatrix,
      });
    }
  }, [currentPiece, board, status]);

  const move = useCallback((dir: number) => {
    if (!currentPiece || status !== GameStatus.PLAYING) return;
    if (!checkCollision(currentPiece.position.x + dir, currentPiece.position.y, currentPiece.matrix, board)) {
      setCurrentPiece({
        ...currentPiece,
        position: { ...currentPiece.position, x: currentPiece.position.x + dir },
      });
    }
  }, [currentPiece, board, status]);

  const drop = useCallback(() => {
    if (!currentPiece || status !== GameStatus.PLAYING) return;
    if (!checkCollision(currentPiece.position.x, currentPiece.position.y + 1, currentPiece.matrix, board)) {
      setCurrentPiece({
        ...currentPiece,
        position: { ...currentPiece.position, y: currentPiece.position.y + 1 },
      });
      dropCounterRef.current = 0;
    } else {
      mergeBoard(currentPiece);
    }
  }, [currentPiece, board, mergeBoard, status]);

  const hardDrop = useCallback(() => {
    if (!currentPiece || status !== GameStatus.PLAYING) return;
    let newY = currentPiece.position.y;
    while (!checkCollision(currentPiece.position.x, newY + 1, currentPiece.matrix, board)) {
      newY++;
    }
    mergeBoard({ ...currentPiece, position: { ...currentPiece.position, y: newY } });
  }, [currentPiece, board, mergeBoard, status]);

  const hold = useCallback(() => {
    if (!currentPiece || !canHold || status !== GameStatus.PLAYING) return;
    const currentShape = currentPiece.shape;
    if (holdPiece) {
      spawnPiece(holdPiece);
    } else {
      spawnPiece();
    }
    setHoldPiece(currentShape);
    setCanHold(false);
  }, [currentPiece, canHold, holdPiece, spawnPiece, status]);

  const reset = useCallback(() => {
    setBoard(createEmptyBoard());
    setScore(0);
    setLines(0);
    setLevel(INITIAL_LEVEL);
    setHoldPiece(null);
    setCanHold(true);
    setNextPieces([getRandomShape(), getRandomShape(), getRandomShape()]);
    setStatus(GameStatus.PLAYING);
    lastTimeRef.current = 0;
    dropCounterRef.current = 0;
  }, []);

  const startGame = useCallback(() => {
    reset();
  }, [reset]);

  const pauseGame = useCallback(() => {
    setStatus(prev => prev === GameStatus.PLAYING ? GameStatus.PAUSED : GameStatus.PLAYING);
  }, []);

  // Update top score
  useEffect(() => {
    if (score > topScore) {
      setTopScore(score);
      localStorage.setItem('tetris-top-score', score.toString());
    }
  }, [score, topScore]);

  // Game loop
  useEffect(() => {
    const update = (time: number) => {
      if (status === GameStatus.PLAYING) {
        const deltaTime = time - lastTimeRef.current;
        lastTimeRef.current = time;
        dropCounterRef.current += deltaTime;

        const interval = Math.max(100, 1000 - (level - 1) * 100);
        if (dropCounterRef.current > interval) {
          drop();
        }
      }
      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [status, level, drop]);

  // Initial pieces
  useEffect(() => {
    if (nextPieces.length === 0) {
      setNextPieces([getRandomShape(), getRandomShape(), getRandomShape()]);
    }
  }, [nextPieces.length]);

  // Start initial piece when playing
  useEffect(() => {
    if (status === GameStatus.PLAYING && !currentPiece) {
        spawnPiece();
    }
  }, [status, currentPiece, spawnPiece]);

  return {
    board,
    currentPiece,
    nextPieces,
    holdPiece,
    score,
    lines,
    level,
    topScore,
    status,
    startGame,
    pauseGame,
    reset,
    move,
    rotate,
    drop,
    hardDrop,
    hold
  };
};
