import { move, setTileIdCounter } from './movement';
import { Direction } from '../types/game';
import type { Grid } from '../types/game';

describe('movement', () => {
  beforeEach(() => {
    setTileIdCounter(100);
  });

  describe('move left', () => {
    it('should slide tiles to the left', () => {
      const grid: Grid = [
        [null, { id: 0, value: 2, position: { row: 0, col: 1 } }, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.LEFT);
      expect(result.moved).toBe(true);
      expect(result.grid[0][0]?.value).toBe(2);
      expect(result.grid[0][1]).toBeNull();
    });

    it('should merge two tiles with same value', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 2, position: { row: 0, col: 1 } },
          null,
          null,
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.LEFT);
      expect(result.moved).toBe(true);
      expect(result.grid[0][0]?.value).toBe(4);
      expect(result.grid[0][1]).toBeNull();
      expect(result.score).toBe(4);
    });

    it('should not merge more than once per tile', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 2, position: { row: 0, col: 1 } },
          { id: 2, value: 2, position: { row: 0, col: 2 } },
          null,
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.LEFT);
      expect(result.grid[0][0]?.value).toBe(4);
      expect(result.grid[0][1]?.value).toBe(2);
      expect(result.grid[0][2]).toBeNull();
      expect(result.score).toBe(4);
    });

    it('should return moved=false if no tiles moved', () => {
      const grid: Grid = [
        [
          { id: 0, value: 2, position: { row: 0, col: 0 } },
          { id: 1, value: 4, position: { row: 0, col: 1 } },
          { id: 2, value: 8, position: { row: 0, col: 2 } },
          { id: 3, value: 16, position: { row: 0, col: 3 } },
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.LEFT);
      expect(result.moved).toBe(false);
    });
  });

  describe('move right', () => {
    it('should slide tiles to the right', () => {
      const grid: Grid = [
        [{ id: 0, value: 2, position: { row: 0, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.RIGHT);
      expect(result.moved).toBe(true);
      expect(result.grid[0][3]?.value).toBe(2);
      expect(result.grid[0][0]).toBeNull();
    });

    it('should merge tiles moving right', () => {
      const grid: Grid = [
        [
          null,
          null,
          { id: 0, value: 2, position: { row: 0, col: 2 } },
          { id: 1, value: 2, position: { row: 0, col: 3 } },
        ],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.RIGHT);
      expect(result.moved).toBe(true);
      expect(result.grid[0][3]?.value).toBe(4);
      expect(result.score).toBe(4);
    });
  });

  describe('move up', () => {
    it('should slide tiles up', () => {
      const grid: Grid = [
        [null, null, null, null],
        [{ id: 0, value: 2, position: { row: 1, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.UP);
      expect(result.moved).toBe(true);
      expect(result.grid[0][0]?.value).toBe(2);
      expect(result.grid[1][0]).toBeNull();
    });

    it('should merge tiles moving up', () => {
      const grid: Grid = [
        [{ id: 0, value: 2, position: { row: 0, col: 0 } }, null, null, null],
        [{ id: 1, value: 2, position: { row: 1, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.UP);
      expect(result.moved).toBe(true);
      expect(result.grid[0][0]?.value).toBe(4);
      expect(result.grid[1][0]).toBeNull();
      expect(result.score).toBe(4);
    });
  });

  describe('move down', () => {
    it('should slide tiles down', () => {
      const grid: Grid = [
        [{ id: 0, value: 2, position: { row: 0, col: 0 } }, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      const result = move(grid, Direction.DOWN);
      expect(result.moved).toBe(true);
      expect(result.grid[3][0]?.value).toBe(2);
      expect(result.grid[0][0]).toBeNull();
    });

    it('should merge tiles moving down', () => {
      const grid: Grid = [
        [null, null, null, null],
        [null, null, null, null],
        [{ id: 0, value: 2, position: { row: 2, col: 0 } }, null, null, null],
        [{ id: 1, value: 2, position: { row: 3, col: 0 } }, null, null, null],
      ];

      const result = move(grid, Direction.DOWN);
      expect(result.moved).toBe(true);
      expect(result.grid[3][0]?.value).toBe(4);
      expect(result.grid[2][0]).toBeNull();
      expect(result.score).toBe(4);
    });
  });
});
