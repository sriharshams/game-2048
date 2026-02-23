import type { Tile as TileType } from '../../types/game';
import styles from './Tile.module.css';

interface TileProps {
  tile: TileType;
}

export const Tile = ({ tile }: TileProps) => {
  const getTileClass = (value: number): string => {
    return `tile-${value}`;
  };

  return (
    <div
      className={`${styles.tile} ${styles[getTileClass(tile.value)]} ${
        tile.isNew ? styles.new : ''
      }`}
      style={
        {
          '--row': tile.position.row,
          '--col': tile.position.col,
        } as React.CSSProperties
      }
    >
      {tile.value}
    </div>
  );
};
