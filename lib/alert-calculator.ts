import * as attemptRepo from '@/lib/repositories/attempts';
import type { Position } from '@/types/models';

export interface WeaknessAlert {
  positionId: string;
  positionName: string;
  recentRate: number;
  previousRate: number;
  decline: number;
}

export interface PracticeGap {
  positionId: string;
  positionName: string;
  count: number;
  averageCount: number;
}

/**
 * 苦手アラート判定
 * 直近10試行の前半5球と後半5球の成功率を比較し、
 * 後半が前半より10%以上低下している配置を検出
 */
export async function detectWeakness(positions: Position[]): Promise<WeaknessAlert[]> {
  const alerts: WeaknessAlert[] = [];

  for (const pos of positions) {
    const recent = await attemptRepo.getRecentAttemptsByPosition(pos.id, 10);
    if (recent.length < 10) continue;

    const firstHalf = recent.slice(0, 5);
    const secondHalf = recent.slice(5, 10);

    const previousRate = firstHalf.filter((a) => a.result === 1).length / 5;
    const recentRate = secondHalf.filter((a) => a.result === 1).length / 5;
    const decline = previousRate - recentRate;

    if (decline >= 0.1) {
      alerts.push({
        positionId: pos.id,
        positionName: pos.name,
        recentRate,
        previousRate,
        decline,
      });
    }
  }

  return alerts.sort((a, b) => b.decline - a.decline);
}

/**
 * 練習偏りアラート判定
 * 直近30日間で平均の1/3以下の練習回数の配置を検出
 */
export async function detectPracticeGaps(positions: Position[]): Promise<PracticeGap[]> {
  if (positions.length === 0) return [];

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const dateFrom = thirtyDaysAgo.toISOString().slice(0, 10);

  const counts = await attemptRepo.getAttemptCountsByPosition(dateFrom);
  const countMap = new Map(counts.map((c) => [c.positionId, c.count]));

  // 全配置の平均試行数
  const totalCount = counts.reduce((sum, c) => sum + c.count, 0);
  const averageCount = totalCount / positions.length;

  if (averageCount === 0) return [];

  const threshold = averageCount / 3;

  const gaps: PracticeGap[] = [];
  for (const pos of positions) {
    const count = countMap.get(pos.id) ?? 0;
    if (count <= threshold) {
      gaps.push({
        positionId: pos.id,
        positionName: pos.name,
        count,
        averageCount,
      });
    }
  }

  return gaps.sort((a, b) => a.count - b.count);
}
