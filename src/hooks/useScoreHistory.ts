import { useCallback } from 'react';
import type { ScoreHistoryEntry } from '../types/game';
import { useLocalStorage } from './useLocalStorage';

interface UseScoreHistoryReturn {
  entries: ScoreHistoryEntry[];
  addEntry: (score: number) => void;
  clearHistory: () => void;
}

/**
 * Custom hook to manage score history with localStorage persistence
 * Stores all game scores chronologically (newest first)
 *
 * @returns Score history entries and management functions
 */
export const useScoreHistory = (): UseScoreHistoryReturn => {
  const [entries, setEntries] = useLocalStorage<ScoreHistoryEntry[]>(
    'scoreHistory',
    []
  );

  const addEntry = useCallback(
    (score: number) => {
      const newEntry: ScoreHistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        score,
        timestamp: Date.now(),
      };

      setEntries((prevEntries) =>
        [...prevEntries, newEntry].sort((a, b) => b.timestamp - a.timestamp)
      );
    },
    [setEntries]
  );

  const clearHistory = useCallback(() => {
    setEntries([]);
  }, [setEntries]);

  return {
    entries,
    addEntry,
    clearHistory,
  };
};
