import { useEffect, useRef } from 'react';
import { useGame } from '../../hooks/useGame';
import { useKeyboard } from '../../hooks/useKeyboard';
import { useScoreHistory } from '../../hooks/useScoreHistory';
import { Header } from '../Header/Header';
import { Grid } from '../Grid/Grid';
import { GameOver } from '../GameOver/GameOver';
import { ScoreHistory } from '../ScoreHistory/ScoreHistory';
import styles from './Game.module.css';

export const Game = () => {
  const { gameState, handleMove, newGame } = useGame();
  const { entries, addEntry, clearHistory } = useScoreHistory();
  const prevGameOverRef = useRef(false);

  useKeyboard(handleMove, !gameState.isGameOver);

  useEffect(() => {
    if (gameState.isGameOver && !prevGameOverRef.current) {
      addEntry(gameState.score);
    }
    prevGameOverRef.current = gameState.isGameOver;
  }, [gameState.isGameOver, gameState.score, addEntry]);

  const handleNewGame = (): void => {
    prevGameOverRef.current = false;
    newGame();
  };

  return (
    <div className={styles.game}>
      <div className={styles.gameArea}>
        <Header
          score={gameState.score}
          bestScore={gameState.bestScore}
          onNewGame={handleNewGame}
        />
        <Grid grid={gameState.grid} />
        {gameState.isGameOver && (
          <GameOver
            score={gameState.score}
            hasWon={gameState.hasWon}
            onRestart={handleNewGame}
          />
        )}
      </div>
      <ScoreHistory entries={entries} onClear={clearHistory} />
    </div>
  );
};
