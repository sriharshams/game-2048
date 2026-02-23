import type { Grid as GridType } from '../../types/game';
import { Tile } from '../Tile/Tile';
import styles from './Grid.module.css';

interface GridProps {
  grid: GridType;
}

export const Grid = ({ grid }: GridProps) => {
  const tiles = grid.flat().filter((tile) => tile !== null);

  return (
    <div className={styles.gridContainer}>
      <div className={styles.gridBackground}>
        {Array.from({ length: 16 }).map((_, index) => (
          <div key={index} className={styles.gridCell} />
        ))}
      </div>
      <div className={styles.gridTiles}>
        {tiles.map((tile) => (
          <Tile key={tile.id} tile={tile} />
        ))}
      </div>
    </div>
  );
};
