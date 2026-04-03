import React, { useRef } from 'react';
import { Circle, G, Text as SvgText, Rect } from 'react-native-svg';
import { PanResponder, type GestureResponderEvent } from 'react-native';
import { BALL_COLORS, CUE_BALL_COLOR, isStripeBall } from '@/constants/ball-colors';
import { PLAY_AREA } from './TableBackground';
import type { Ball } from '@/types/models';

const BALL_R = 9;
const BALL_R_THUMB = 6;

interface Props {
  ball: Ball;
  size: 'full' | 'thumbnail';
  interactive: boolean;
  onMove?: (id: string, x: number, y: number) => void;
}

/** 正規化座標(0-1)をSVG座標に変換 */
function toSvg(nx: number, ny: number) {
  return {
    x: PLAY_AREA.x + nx * PLAY_AREA.w,
    y: PLAY_AREA.y + ny * PLAY_AREA.h,
  };
}

/** SVG座標を正規化座標(0-1)にクランプ付きで変換 */
function toNormalized(svgX: number, svgY: number) {
  const x = Math.max(0, Math.min(1, (svgX - PLAY_AREA.x) / PLAY_AREA.w));
  const y = Math.max(0, Math.min(1, (svgY - PLAY_AREA.y) / PLAY_AREA.h));
  return { x, y };
}

export default function BallMarker({ ball, size, interactive, onMove }: Props) {
  const r = size === 'thumbnail' ? BALL_R_THUMB : BALL_R;
  const pos = toSvg(ball.x, ball.y);
  const color = ball.type === 'cue' ? CUE_BALL_COLOR : (BALL_COLORS[ball.number ?? 1] ?? '#888');
  const stripe = ball.type === 'object' && isStripeBall(ball.number ?? 0);
  const showNumber = size === 'full' && ball.type === 'object' && ball.number != null;

  // ドラッグ用のref（SVGコンテナのlayout offsetを保持）
  const layoutRef = useRef<{ ox: number; oy: number; scale: number }>({ ox: 0, oy: 0, scale: 1 });

  const panResponder = useRef(
    interactive && onMove
      ? PanResponder.create({
          onStartShouldSetPanResponder: () => true,
          onMoveShouldSetPanResponder: () => true,
          onPanResponderMove: (_: GestureResponderEvent, gs) => {
            // gs.moveX/moveY はスクリーン座標なのでSVGスケールを考慮
            // dx/dyを正規化座標のデルタに変換
            const { scale } = layoutRef.current;
            const dx = gs.dx / (PLAY_AREA.w * scale);
            const dy = gs.dy / (PLAY_AREA.h * scale);
            const nx = Math.max(0, Math.min(1, ball.x + dx));
            const ny = Math.max(0, Math.min(1, ball.y + dy));
            onMove(ball.id, nx, ny);
          },
        })
      : undefined,
  ).current;

  return (
    <G {...(panResponder?.panHandlers ?? {})}>
      {/* ボール本体 */}
      <Circle cx={pos.x} cy={pos.y} r={r} fill={color} stroke="#333" strokeWidth={0.5} />

      {/* ストライプ帯 */}
      {stripe && (
        <Rect
          x={pos.x - r * 0.65}
          y={pos.y - r * 0.3}
          width={r * 1.3}
          height={r * 0.6}
          rx={r * 0.15}
          fill="#FFFFFF"
        />
      )}

      {/* 番号 */}
      {showNumber && (
        <SvgText
          x={pos.x}
          y={pos.y + r * 0.35}
          fontSize={r * 0.9}
          fontWeight="bold"
          fill={ball.number === 8 ? '#FFF' : '#000'}
          textAnchor="middle"
        >
          {ball.number}
        </SvgText>
      )}

      {/* 手球のドット（視認性向上） */}
      {ball.type === 'cue' && size === 'full' && (
        <Circle cx={pos.x} cy={pos.y} r={r * 0.15} fill="#CCC" />
      )}
    </G>
  );
}

export { toSvg, toNormalized, BALL_R };
