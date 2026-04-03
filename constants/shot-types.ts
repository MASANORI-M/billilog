import type { ShotType } from '@/types/models';

export const SHOT_TYPE_LABELS: Record<ShotType, string> = {
  cut: 'カット（厚み）',
  draw: '引き球',
  follow: '押し球',
  spin_left: 'ひねり左',
  spin_right: 'ひねり右',
  cushion: 'クッション際',
  combo: 'コンビ',
  safety: 'セーフティ',
};

export const SHOT_TYPES = Object.keys(SHOT_TYPE_LABELS) as ShotType[];
