import { Direction } from '../types/game';
import type { Grid, Tile } from '../types/game';
import { cloneGrid } from './grid';

let tileIdCounter = 0;

export const setTileIdCounter = (value: number): void => {
  tileIdCounter = value;
};

interface MoveResult {
  grid: Grid;
  score: number;
  moved: boolean;
}

const rotateGridClockwise = (grid: Grid): Grid => {
  const size = 4;
  const rotated: Grid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      rotated[col][size - 1 - row] = grid[row][col];
    }
  }

  return rotated;
};

const rotateGridCounterClockwise = (grid: Grid): Grid => {
  const size = 4;
  const rotated: Grid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      rotated[size - 1 - col][row] = grid[row][col];
    }
  }

  return rotated;
};

const updateTilePositions = (grid: Grid): Grid => {
  const newGrid = cloneGrid(grid);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = newGrid[row][col];
      if (tile) {
        tile.position = { row, col };
      }
    }
  }
  return newGrid;
};

const slideRowLeft = (
  row: (Tile | null)[]
): { row: (Tile | null)[]; score: number; moved: boolean } => {
  let score = 0;
  let moved = false;

  // Filter out nulls to get only tiles
  const tiles = row.filter((tile) => tile !== null) as Tile[];

  if (tiles.length === 0) {
    return { row, score, moved };
  }

  const newRow: (Tile | null)[] = Array.from({ length: 4 }, () => null);
  let currentIndex = 0;

  for (let i = 0; i < tiles.length; i++) {
    if (i < tiles.length - 1 && tiles[i].value === tiles[i + 1].value) {
      // Merge tiles
      const mergedValue = tiles[i].value * 2;
      newRow[currentIndex] = {
        id: tileIdCounter++,
        value: mergedValue,
        position: { row: 0, col: currentIndex },
        mergedFrom: [tiles[i], tiles[i + 1]],
      };
      score += mergedValue;
      moved = true;
      i++; // Skip next tile as it's merged
      currentIndex++;
    } else {
      // Move tile
      newRow[currentIndex] = { ...tiles[i] };
      if (currentIndex !== row.indexOf(tiles[i])) {
        moved = true;
      }
      currentIndex++;
    }
  }

  return { row: newRow, score, moved };
};

const moveLeft = (grid: Grid): MoveResult => {
  let totalScore = 0;
  let anyMoved = false;
  const newGrid: Grid = [];

  for (let row = 0; row < 4; row++) {
    const { row: newRow, score, moved } = slideRowLeft(grid[row]);
    newGrid.push(newRow);
    totalScore += score;
    if (moved) {
      anyMoved = true;
    }
  }

  return {
    grid: updateTilePositions(newGrid),
    score: totalScore,
    moved: anyMoved,
  };
};

export const move = (grid: Grid, direction: Direction): MoveResult => {
  // Get the current max tile ID to continue from it
  let maxId = 0;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = grid[row][col];
      if (tile && tile.id > maxId) {
        maxId = tile.id;
      }
    }
  }
  tileIdCounter = maxId + 1;

  let rotatedGrid = cloneGrid(grid);
  let rotations = 0;

  // Rotate grid to convert movement to left
  switch (direction) {
    case Direction.LEFT:
      rotations = 0;
      break;
    case Direction.UP:
      rotatedGrid = rotateGridCounterClockwise(rotatedGrid);
      rotations = 1;
      break;
    case Direction.RIGHT:
      rotatedGrid = rotateGridClockwise(rotatedGrid);
      rotatedGrid = rotateGridClockwise(rotatedGrid);
      rotations = 2;
      break;
    case Direction.DOWN:
      rotatedGrid = rotateGridClockwise(rotatedGrid);
      rotations = 3;
      break;
  }

  // Perform left move
  const result = moveLeft(rotatedGrid);

  // Rotate back
  for (let i = 0; i < rotations; i++) {
    result.grid = rotateGridClockwise(result.grid);
  }

  result.grid = updateTilePositions(result.grid);

  return result;
};
