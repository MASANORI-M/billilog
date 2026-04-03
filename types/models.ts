/** ボール1個の情報 */
export interface Ball {
  id: string;
  /** cue = 手球, object = 的球 */
  type: 'cue' | 'object';
  /** 的球の番号（1-15） */
  number?: number;
  /** テーブル上のX座標（0.0 - 1.0） */
  x: number;
  /** テーブル上のY座標（0.0 - 1.0） */
  y: number;
}

/** ショット種別 */
export type ShotType =
  | 'cut'
  | 'draw'
  | 'follow'
  | 'spin_left'
  | 'spin_right'
  | 'cushion'
  | 'combo'
  | 'safety';

/** 配置マスタ */
export interface Position {
  id: string;
  name: string;
  balls: Ball[];
  targetPocket: number | null; // 0-5 (6ポケット)
  shotTypes: ShotType[];
  difficulty: number; // 1-5
  tags: string[];
  memo: string;
  createdAt: string; // ISO8601
  updatedAt: string; // ISO8601
}

/** 練習セッション */
export interface Session {
  id: string;
  date: string; // YYYY-MM-DD
  memo: string;
  createdAt: string; // ISO8601
}

/** 1球ごとの試行記録 */
export interface Attempt {
  id: string;
  sessionId: string;
  positionId: string;
  /** 1 = 成功, 0 = 失敗 */
  result: number;
  createdAt: string; // ISO8601
}

/** 配置別の統計 */
export interface PositionStat {
  positionId: string;
  positionName: string;
  total: number;
  success: number;
  rate: number;
}

/** ショット種別別の統計 */
export interface ShotTypeStat {
  shotType: ShotType;
  total: number;
  success: number;
  rate: number;
}

/** 日別統計 */
export interface DailyStat {
  date: string;
  total: number;
  success: number;
  rate: number;
}
