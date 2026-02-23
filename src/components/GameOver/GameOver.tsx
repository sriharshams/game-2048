import styles from './GameOver.module.css';

interface GameOverProps {
  score: number;
  hasWon: boolean;
  onRestart: () => void;
}

export const GameOver = ({ score, hasWon, onRestart }: GameOverProps) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>{hasWon ? 'You Win!' : 'Game Over'}</h2>
        <p className={styles.score}>Final Score: {score}</p>
        <button className={styles.restartButton} onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  );
};
