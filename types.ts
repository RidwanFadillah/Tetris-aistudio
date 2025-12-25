
export type ShapeType = 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

export interface Piece {
  shape: ShapeType;
  position: { x: number; y: number };
  rotation: number;
  matrix: number[][];
  color: string;
}

export type BoardCell = string | null;
export type BoardMatrix = BoardCell[][];

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER'
}

export interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  level: number;
  date: string;
}

export type AppScreen = 'MENU' | 'GAME' | 'SCORES' | 'SETTINGS';
