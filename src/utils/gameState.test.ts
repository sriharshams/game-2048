import { hasWon, hasValidMoves, isGameOver } from './gameState';
import type { Grid } from '../types/game';

describe('gameState', () => {
  describe('hasWon', () => {
    it('should return true when 2048 tile exists', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2048, position: { row: 0, col: 0 } },
          null,
          null,
          null,
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(hasWon(grid)).toBe(true);
    });

    it('should return false when no 2048 tile exists', () => {
      const grid: Grid = [
        [
          { id: 0, value: 1024, position: { row: 0, col: 0 } },
          { id: 1, value: 512, position: { row: 0, col: 1 } },
          null,
          null,
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(hasWon(grid)).toBe(false);
    });
  });

  describe('hasValidMoves', () => {
    it('should return true when there are empty cells', () => {
      const grid: Grid = [
        [{ id: 0, value: 2, position: { row: 0, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(hasValidMoves(grid)).toBe(true);
    });

    it('should return true when adjacent tiles can merge horizontally', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 2, position: { row: 0, col: 1 } },
          { id: 2, value: 4, position: { row: 0, col: 2 } },
          { id: 3, value: 8, position: { row: 0, col: 3 } },
        ],
        [
          { id: 4, value: 16, position: { row: 1, col: 0 } },
          { id: 5, value: 32, position: { row: 1, col: 1 } },
          { id: 6, value: 64, position: { row: 1, col: 2 } },
          { id: 7, value: 128, position: { row: 1, col: 3 } },
        ],
        [
          { id: 8, value: 256, position: { row: 2, col: 0 } },
          { id: 9, value: 512, position: { row: 2, col: 1 } },
          { id: 10, value: 1024, position: { row: 2, col: 2 } },
          { id: 11, value: 2048, position: { row: 2, col: 3 } },
        ],
        [
          { id: 12, value: 4, position: { row: 3, col: 0 } },
          { id: 13, value: 8, position: { row: 3, col: 1 } },
          { id: 14, value: 16, position: { row: 3, col: 2 } },
          { id: 15, value: 32, position: { row: 3, col: 3 } },
        ],
      ];

      expect(hasValidMoves(grid)).toBe(true);
    });

    it('should return true when adjacent tiles can merge vertically', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 4, position: { row: 0, col: 1 } },
          { id: 2, value: 8, position: { row: 0, col: 2 } },
          { id: 3, value: 16, position: { row: 0, col: 3 } },
        ],
        [
          { id: 4, value: 2, position: { row: 1, col: 0 } },
          { id: 5, value: 32, position: { row: 1, col: 1 } },
          { id: 6, value: 64, position: { row: 1, col: 2 } },
          { id: 7, value: 128, position: { row: 1, col: 3 } },
        ],
        [
          { id: 8, value: 256, position: { row: 2, col: 0 } },
          { id: 9, value: 512, position: { row: 2, col: 1 } },
          { id: 10, value: 1024, position: { row: 2, col: 2 } },
          { id: 11, value: 2048, position: { row: 2, col: 3 } },
        ],
        [
          { id: 12, value: 4, position: { row: 3, col: 0 } },
          { id: 13, value: 8, position: { row: 3, col: 1 } },
          { id: 14, value: 16, position: { row: 3, col: 2 } },
          { id: 15, value: 32, position: { row: 3, col: 3 } },
        ],
      ];

      expect(hasValidMoves(grid)).toBe(true);
    });

    it('should return false when grid is full and no merges possible', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 4, position: { row: 0, col: 1 } },
          { id: 2, value: 8, position: { row: 0, col: 2 } },
          { id: 3, value: 16, position: { row: 0, col: 3 } },
        ],
        [
          { id: 4, value: 32, position: { row: 1, col: 0 } },
          { id: 5, value: 64, position: { row: 1, col: 1 } },
          { id: 6, value: 128, position: { row: 1, col: 2 } },
          { id: 7, value: 256, position: { row: 1, col: 3 } },
        ],
        [
          { id: 8, value: 512, position: { row: 2, col: 0 } },
          { id: 9, value: 1024, position: { row: 2, col: 1 } },
          { id: 10, value: 2048, position: { row: 2, col: 2 } },
          { id: 11, value: 4, position: { row: 2, col: 3 } },
        ],
        [
          { id: 12, value: 8, position: { row: 3, col: 0 } },
          { id: 13, value: 16, position: { row: 3, col: 1 } },
          { id: 14, value: 32, position: { row: 3, col: 2 } },
          { id: 15, value: 64, position: { row: 3, col: 3 } },
        ],
      ];

      expect(hasValidMoves(grid)).toBe(false);
    });
  });

  describe('isGameOver', () => {
    it('should return false when moves are available', () => {
      const grid: Grid = [
        [{ id: 0, value: 2, position: { row: 0, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(isGameOver(grid)).toBe(false);
    });

    it('should return true when no moves are available', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 4, position: { row: 0, col: 1 } },
          { id: 2, value: 8, position: { row: 0, col: 2 } },
          { id: 3, value: 16, position: { row: 0, col: 3 } },
        ],
        [
          { id: 4, value: 32, position: { row: 1, col: 0 } },
          { id: 5, value: 64, position: { row: 1, col: 1 } },
          { id: 6, value: 128, position: { row: 1, col: 2 } },
          { id: 7, value: 256, position: { row: 1, col: 3 } },
        ],
        [
          { id: 8, value: 512, position: { row: 2, col: 0 } },
          { id: 9, value: 1024, position: { row: 2, col: 1 } },
          { id: 10, value: 2048, position: { row: 2, col: 2 } },
          { id: 11, value: 4, position: { row: 2, col: 3 } },
        ],
        [
          { id: 12, value: 8, position: { row: 3, col: 0 } },
          { id: 13, value: 16, position: { row: 3, col: 1 } },
          { id: 14, value: 32, position: { row: 3, col: 2 } },
          { id: 15, value: 64, position: { row: 3, col: 3 } },
        ],
      ];

      expect(isGameOver(grid)).toBe(true);
    });
  });
});
