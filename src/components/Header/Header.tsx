import styles from './Header.module.css';

interface HeaderProps {
  score: number;
  bestScore: number;
  onNewGame: () => void;
}

export const Header = ({ score, bestScore, onNewGame }: HeaderProps) => {
  return (
    <div className={styles.header}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>2048</h1>
        <p className={styles.instructions}>
          Use arrow keys or WASD to move tiles
        </p>
      </div>
      <div className={styles.rightSection}>
        <div className={styles.scores}>
          <div className={styles.scoreBox}>
            <div className={styles.scoreLabel}>Score</div>
            <div className={styles.scoreValue}>{score}</div>
          </div>
          <div className={styles.scoreBox}>
            <div className={styles.scoreLabel}>Best</div>
            <div className={styles.scoreValue}>{bestScore}</div>
          </div>
        </div>
        <button className={styles.newGameButton} onClick={onNewGame}>
          New Game
        </button>
      </div>
    </div>
  );
};
