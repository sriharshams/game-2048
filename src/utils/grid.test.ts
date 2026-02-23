import {
  createEmptyGrid,
  getEmptyCells,
  addRandomTile,
  cloneGrid,
  initializeGrid,
  resetTileIdCounter,
} from './grid';

describe('grid utilities', () => {
  beforeEach(() => {
    resetTileIdCounter();
  });

  describe('createEmptyGrid', () => {
    it('should create a 4x4 grid filled with null', () => {
      const grid = createEmptyGrid();
      expect(grid).toHaveLength(4);
      expect(grid[0]).toHaveLength(4);
      expect(grid.flat().every((cell) => cell === null)).toBe(true);
    });
  });

  describe('getEmptyCells', () => {
    it('should return all positions when grid is empty', () => {
      const grid = createEmptyGrid();
      const emptyCells = getEmptyCells(grid);
      expect(emptyCells).toHaveLength(16);
    });

    it('should return no positions when grid is full', () => {
      const grid = createEmptyGrid();
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          grid[row][col] = {
            id: row * 4 + col,
            value: 2,
            position: { row, col },
          };
        }
      }
      const emptyCells = getEmptyCells(grid);
      expect(emptyCells).toHaveLength(0);
    });

    it('should return correct positions for partially filled grid', () => {
      const grid = createEmptyGrid();
      grid[0][0] = { id: 0, value: 2, position: { row: 0, col: 0 } };
      grid[1][1] = { id: 1, value: 4, position: { row: 1, col: 1 } };
      const emptyCells = getEmptyCells(grid);
      expect(emptyCells).toHaveLength(14);
    });
  });

  describe('addRandomTile', () => {
    it('should add a tile with value 2 or 4 to an empty cell', () => {
      const grid = createEmptyGrid();
      const newGrid = addRandomTile(grid);
      const tiles = newGrid.flat().filter((tile) => tile !== null);
      expect(tiles).toHaveLength(1);
      expect([2, 4]).toContain(tiles[0].value);
      expect(tiles[0].isNew).toBe(true);
    });

    it('should not modify original grid', () => {
      const grid = createEmptyGrid();
      const newGrid = addRandomTile(grid);
      expect(grid).not.toBe(newGrid);
      expect(grid.flat().every((cell) => cell === null)).toBe(true);
    });

    it('should return same grid if no empty cells', () => {
      const grid = createEmptyGrid();
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          grid[row][col] = {
            id: row * 4 + col,
            value: 2,
            position: { row, col },
          };
        }
      }
      const newGrid = addRandomTile(grid);
      expect(newGrid).toBe(grid);
    });
  });

  describe('cloneGrid', () => {
    it('should create a deep copy of the grid', () => {
      const grid = createEmptyGrid();
      grid[0][0] = { id: 0, value: 2, position: { row: 0, col: 0 } };
      const cloned = cloneGrid(grid);
      expect(cloned).not.toBe(grid);
      expect(cloned[0]).not.toBe(grid[0]);
      expect(cloned[0][0]).not.toBe(grid[0][0]);
      expect(cloned[0][0]?.value).toBe(2);
    });
  });

  describe('initializeGrid', () => {
    it('should create a grid with 2 tiles', () => {
      const grid = initializeGrid();
      const tiles = grid.flat().filter((tile) => tile !== null);
      expect(tiles).toHaveLength(2);
    });

    it('should create tiles with value 2 or 4', () => {
      const grid = initializeGrid();
      const tiles = grid.flat().filter((tile) => tile !== null);
      tiles.forEach((tile) => {
        expect([2, 4]).toContain(tile.value);
      });
    });
  });
});
