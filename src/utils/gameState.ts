import type { Grid } from '../types/game';
import { getEmptyCells } from './grid';

export const hasWon = (grid: Grid): boolean => {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = grid[row][col];
      if (tile && tile.value === 2048) {
        return true;
      }
    }
  }
  return false;
};

export const hasValidMoves = (grid: Grid): boolean => {
  // Check for empty cells
  if (getEmptyCells(grid).length > 0) {
    return true;
  }

  // Check for mergeable neighbors
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = grid[row][col];
      if (!tile) continue;

      // Check right neighbor
      if (col < 3) {
        const rightTile = grid[row][col + 1];
        if (rightTile && rightTile.value === tile.value) {
          return true;
        }
      }

      // Check bottom neighbor
      if (row < 3) {
        const bottomTile = grid[row + 1][col];
        if (bottomTile && bottomTile.value === tile.value) {
          return true;
        }
      }
    }
  }

  return false;
};

export const isGameOver = (grid: Grid): boolean => {
  return !hasValidMoves(grid);
};
