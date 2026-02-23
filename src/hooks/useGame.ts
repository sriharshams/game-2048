import { useState, useCallback, useEffect } from 'react';
import { Direction } from '../types/game';
import type { GameState, Grid } from '../types/game';
import { initializeGrid, addRandomTile } from '../utils/grid';
import { move } from '../utils/movement';
import { hasWon, isGameOver } from '../utils/gameState';
import { useLocalStorage } from './useLocalStorage';

interface UseGameReturn {
  gameState: GameState;
  handleMove: (direction: Direction) => void;
  newGame: () => void;
}

export const useGame = (): UseGameReturn => {
  const [bestScore, setBestScore] = useLocalStorage<number>('bestScore', 0);
  const [grid, setGrid] = useState<Grid>(() => initializeGrid());
  const [score, setScore] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [won, setWon] = useState<boolean>(false);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
    }
  }, [score, bestScore, setBestScore]);

  const handleMove = useCallback(
    (direction: Direction) => {
      if (gameOver) return;

      const result = move(grid, direction);

      if (!result.moved) return;

      const newGrid = addRandomTile(result.grid);
      setGrid(newGrid);
      setScore((prev) => prev + result.score);

      if (!won && hasWon(newGrid)) {
        setWon(true);
      }

      if (isGameOver(newGrid)) {
        setGameOver(true);
      }
    },
    [grid, gameOver, won]
  );

  const newGame = useCallback(() => {
    setGrid(initializeGrid());
    setScore(0);
    setGameOver(false);
    setWon(false);
  }, []);

  return {
    gameState: {
      grid,
      score,
      bestScore,
      isGameOver: gameOver,
      hasWon: won,
    },
    handleMove,
    newGame,
  };
};
