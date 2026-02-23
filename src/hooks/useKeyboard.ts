import { useEffect } from 'react';
import { Direction } from '../types/game';

export const useKeyboard = (
  onMove: (direction: Direction) => void,
  enabled: boolean = true
): void => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      const keyMap: Record<string, Direction> = {
        ArrowUp: Direction.UP,
        ArrowDown: Direction.DOWN,
        ArrowLeft: Direction.LEFT,
        ArrowRight: Direction.RIGHT,
        w: Direction.UP,
        W: Direction.UP,
        s: Direction.DOWN,
        S: Direction.DOWN,
        a: Direction.LEFT,
        A: Direction.LEFT,
        d: Direction.RIGHT,
        D: Direction.RIGHT,
      };

      const direction = keyMap[event.key];
      if (direction) {
        event.preventDefault();
        onMove(direction);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onMove, enabled]);
};
