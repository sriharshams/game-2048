import type { Grid, Position } from '../types/game';

let tileIdCounter = 0;

export const resetTileIdCounter = (): void => {
  tileIdCounter = 0;
};

export const createEmptyGrid = (): Grid => {
  return Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => null));
};

export const getEmptyCells = (grid: Grid): Position[] => {
  const emptyCells: Position[] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (grid[row][col] === null) {
        emptyCells.push({ row, col });
      }
    }
  }
  return emptyCells;
};

export const addRandomTile = (grid: Grid): Grid => {
  const emptyCells = getEmptyCells(grid);
  if (emptyCells.length === 0) {
    return grid;
  }

  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const value = Math.random() < 0.9 ? 2 : 4;

  const newGrid = cloneGrid(grid);
  newGrid[randomCell.row][randomCell.col] = {
    id: tileIdCounter++,
    value,
    position: randomCell,
    isNew: true,
  };

  return newGrid;
};

export const cloneGrid = (grid: Grid): Grid => {
  return grid.map((row) => row.map((tile) => (tile ? { ...tile } : null)));
};

export const initializeGrid = (): Grid => {
  resetTileIdCounter();
  let grid = createEmptyGrid();
  grid = addRandomTile(grid);
  grid = addRandomTile(grid);
  return grid;
};
