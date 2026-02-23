import type { ScoreHistoryEntry } from '../../types/game';
import styles from './ScoreHistory.module.css';

/**
 * Props for the ScoreHistory component
 */
interface ScoreHistoryProps {
  /** Array of score history entries to display */
  entries: ScoreHistoryEntry[];
  /** Callback to clear all score history */
  onClear?: () => void;
}

/**
 * ScoreHistory component that displays a sidebar with all game scores
 * in chronological order (newest first).
 *
 * @param props - Component props
 * @returns ScoreHistory sidebar component
 */
export const ScoreHistory = ({ entries, onClear }: ScoreHistoryProps) => {
  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Find the highest score for highlighting
  const highestScore =
    entries.length > 0 ? Math.max(...entries.map((e) => e.score)) : 0;

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Score History</h2>
      </div>

      <div className={styles.content}>
        {entries.length === 0 ? (
          <p className={styles.emptyMessage}>
            No games played yet. Start a new game!
          </p>
        ) : (
          <div className={styles.entryList}>
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                className={`${styles.entry} ${
                  entry.score === highestScore ? styles.highScore : ''
                }`}
                data-testid={`score-entry-${entry.id}`}
                data-highest={entry.score === highestScore}
              >
                <div className={styles.entryHeader}>
                  <span className={styles.entryNumber}>#{index + 1}</span>
                  <span className={styles.entryScore}>{entry.score}</span>
                </div>
                <div className={styles.entryDate}>
                  {formatDate(entry.timestamp)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {entries.length > 0 && onClear && (
        <div className={styles.footer}>
          <button className={styles.clearButton} onClick={onClear}>
            Clear History
          </button>
        </div>
      )}
    </div>
  );
};
