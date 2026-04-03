import React from 'react';
import { Rect, Line } from 'react-native-svg';

/** テーブルのレイアウト定数 */
export const TABLE = {
  /** クッション幅（SVG座標） */
  CUSHION: 20,
  /** テーブル内側幅 */
  INNER_W: 360,
  /** テーブル内側高さ */
  INNER_H: 180,
  /** SVG全体幅 */
  WIDTH: 400,
  /** SVG全体高さ */
  HEIGHT: 220,
  /** ポケット半径 */
  POCKET_R: 12,
} as const;

/** プレイエリアの原点 */
export const PLAY_AREA = {
  x: TABLE.CUSHION,
  y: TABLE.CUSHION,
  w: TABLE.INNER_W,
  h: TABLE.INNER_H,
};

interface Props {
  showHeadString?: boolean;
}

export default function TableBackground({ showHeadString = false }: Props) {
  return (
    <>
      {/* 外枠（木フレーム） */}
      <Rect
        x={0}
        y={0}
        width={TABLE.WIDTH}
        height={TABLE.HEIGHT}
        rx={8}
        ry={8}
        fill="#5C3A1E"
      />
      {/* フェルト面 */}
      <Rect
        x={PLAY_AREA.x}
        y={PLAY_AREA.y}
        width={PLAY_AREA.w}
        height={PLAY_AREA.h}
        fill="#0A6E3A"
      />
      {/* クッションライン */}
      <Rect
        x={PLAY_AREA.x}
        y={PLAY_AREA.y}
        width={PLAY_AREA.w}
        height={PLAY_AREA.h}
        fill="none"
        stroke="#0D8A4A"
        strokeWidth={2}
      />
      {/* ヘッドライン（任意表示） */}
      {showHeadString && (
        <Line
          x1={PLAY_AREA.x + PLAY_AREA.w * 0.25}
          y1={PLAY_AREA.y}
          x2={PLAY_AREA.x + PLAY_AREA.w * 0.25}
          y2={PLAY_AREA.y + PLAY_AREA.h}
          stroke="#0D8A4A"
          strokeWidth={1}
          strokeDasharray="4,4"
        />
      )}
    </>
  );
}
