import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg from 'react-native-svg';
import type { Ball } from '@/types/models';
import TableBackground, { TABLE } from './TableBackground';
import PocketMarker, { POCKET_POSITIONS } from './PocketMarker';
import BallMarker from './BallMarker';

interface BilliardTableProps {
  mode: 'interactive' | 'readonly';
  balls: Ball[];
  targetPocket?: number | null; // 0-5
  onBallMove?: (id: string, x: number, y: number) => void;
  onPocketSelect?: (index: number) => void;
  size?: 'full' | 'thumbnail';
}

export default function BilliardTable({
  mode,
  balls,
  targetPocket,
  onBallMove,
  onPocketSelect,
  size = 'full',
}: BilliardTableProps) {
  const interactive = mode === 'interactive';

  const handlePocketPress = useCallback(
    (index: number) => {
      if (interactive && onPocketSelect) {
        onPocketSelect(index);
      }
    },
    [interactive, onPocketSelect],
  );

  return (
    <View style={size === 'thumbnail' ? styles.thumbnailContainer : styles.fullContainer}>
      <Svg
        viewBox={`0 0 ${TABLE.WIDTH} ${TABLE.HEIGHT}`}
        style={styles.svg}
      >
        <TableBackground showHeadString={size === 'full'} />

        {/* ポケット */}
        {POCKET_POSITIONS.map((_, i) => (
          <PocketMarker
            key={`pocket-${i}`}
            index={i}
            isTarget={targetPocket === i}
            onPress={interactive ? () => handlePocketPress(i) : undefined}
          />
        ))}

        {/* ボール */}
        {balls.map((ball) => (
          <BallMarker
            key={ball.id}
            ball={ball}
            size={size}
            interactive={interactive}
            onMove={onBallMove}
          />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    width: '100%',
    aspectRatio: TABLE.WIDTH / TABLE.HEIGHT,
  },
  thumbnailContainer: {
    width: 120,
    aspectRatio: TABLE.WIDTH / TABLE.HEIGHT,
  },
  svg: {
    width: '100%',
    height: '100%',
  },
});

export type { BilliardTableProps };
