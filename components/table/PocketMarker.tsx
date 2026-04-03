import React from 'react';
import { Circle } from 'react-native-svg';
import { PLAY_AREA, TABLE } from './TableBackground';

/** 6ポケットの位置 (index 0-5) */
const POCKET_POSITIONS: { x: number; y: number }[] = [
  // 上段：左上、上中央、右上
  { x: PLAY_AREA.x, y: PLAY_AREA.y },
  { x: PLAY_AREA.x + PLAY_AREA.w / 2, y: PLAY_AREA.y },
  { x: PLAY_AREA.x + PLAY_AREA.w, y: PLAY_AREA.y },
  // 下段：左下、下中央、右下
  { x: PLAY_AREA.x, y: PLAY_AREA.y + PLAY_AREA.h },
  { x: PLAY_AREA.x + PLAY_AREA.w / 2, y: PLAY_AREA.y + PLAY_AREA.h },
  { x: PLAY_AREA.x + PLAY_AREA.w, y: PLAY_AREA.y + PLAY_AREA.h },
];

export { POCKET_POSITIONS };

interface Props {
  index: number;
  isTarget: boolean;
  onPress?: () => void;
}

export default function PocketMarker({ index, isTarget, onPress }: Props) {
  const pos = POCKET_POSITIONS[index];
  if (!pos) return null;

  return (
    <Circle
      cx={pos.x}
      cy={pos.y}
      r={TABLE.POCKET_R}
      fill={isTarget ? '#FFD700' : '#1A1A1A'}
      stroke={isTarget ? '#FFA500' : 'none'}
      strokeWidth={isTarget ? 2 : 0}
      onPress={onPress}
    />
  );
}
