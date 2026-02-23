export interface Position {
  row: number;
  col: number;
}

export interface Tile {
  id: number;
  value: number;
  position: Position;
  isNew?: boolean;
  mergedFrom?: [Tile, Tile];
}

export type Grid = (Tile | null)[][];

export const Direction = {
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
} as const;

export type Direction = (typeof Direction)[keyof typeof Direction];

export interface GameState {
  grid: Grid;
  score: number;
  bestScore: number;
  isGameOver: boolean;
  hasWon: boolean;
}

export interface ScoreHistoryEntry {
  id: string;
  score: number;
  timestamp: number;
}
