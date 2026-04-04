import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import PeriodFilter, { type Period } from '@/components/stats/PeriodFilter';
import ShotTypeStats from '@/components/stats/ShotTypeStats';
import PositionRankingList from '@/components/stats/PositionRankingList';
import WeaknessAlertComponent from '@/components/stats/WeaknessAlert';
import PracticeGapAlert from '@/components/stats/PracticeGapAlert';
import SuccessRateLineChart from '@/components/charts/SuccessRateLineChart';
import { useStatsStore } from '@/store/stats-store';
import { usePositionStore } from '@/store/position-store';
import {
  detectWeakness,
  detectPracticeGaps,
  type WeaknessAlert,
  type PracticeGap,
} from '@/lib/alert-calculator';

function getDateRange(period: Period): { from?: string; to?: string } {
  if (period === 'all') return {};
  const now = new Date();
  const days = period === '7d' ? 7 : 30;
  const from = new Date(now);
  from.setDate(now.getDate() - days);
  return {
    from: from.toISOString().slice(0, 10),
    to: now.toISOString().slice(0, 10),
  };
}

export default function StatsScreen() {
  const [period, setPeriod] = useState<Period>('all');
  const [weaknessAlerts, setWeaknessAlerts] = useState<WeaknessAlert[]>([]);
  const [practiceGaps, setPracticeGaps] = useState<PracticeGap[]>([]);

  const positionStats = useStatsStore((s) => s.positionStats);
  const shotTypeStats = useStatsStore((s) => s.shotTypeStats);
  const dailyStats = useStatsStore((s) => s.dailyStats);
  const isLoading = useStatsStore((s) => s.isLoading);
  const fetchStats = useStatsStore((s) => s.fetchStats);

  const positions = usePositionStore((s) => s.positions);
  const fetchPositions = usePositionStore((s) => s.fetchPositions);

  const loadData = useCallback(
    async (p: Period) => {
      const range = getDateRange(p);
      await Promise.all([fetchStats(range.from, range.to), fetchPositions()]);
    },
    [fetchStats, fetchPositions],
  );

  useEffect(() => {
    loadData(period);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  // アラート計算
  useEffect(() => {
    if (positions.length === 0) return;
    (async () => {
      const [weakness, gaps] = await Promise.all([
        detectWeakness(positions),
        detectPracticeGaps(positions),
      ]);
      setWeaknessAlerts(weakness);
      setPracticeGaps(gaps);
    })();
  }, [positions, positionStats]);

  const weaknessIds = useMemo(
    () => new Set(weaknessAlerts.map((a) => a.positionId)),
    [weaknessAlerts],
  );

  const chartData = useMemo(
    () => dailyStats.map((d) => ({ date: d.date, rate: d.rate, total: d.total })),
    [dailyStats],
  );

  const hasData = positionStats.length > 0 || shotTypeStats.length > 0;

  return (
    <ThemedView style={styles.container}>
      <PeriodFilter value={period} onChange={setPeriod} />

      <ScrollView contentContainerStyle={styles.content}>
        {!hasData && !isLoading ? (
          <ThemedView style={styles.empty}>
            <ThemedText style={styles.emptyText}>
              まだ練習記録がありません
            </ThemedText>
            <ThemedText style={styles.emptySubtext}>
              練習を記録すると統計が表示されます
            </ThemedText>
          </ThemedView>
        ) : (
          <>
            {/* 成長推移グラフ */}
            <ThemedView style={styles.section}>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                成功率の推移
              </ThemedText>
              <SuccessRateLineChart data={chartData} height={200} />
            </ThemedView>

            {/* アラート */}
            <ThemedView style={styles.section}>
              <WeaknessAlertComponent alerts={weaknessAlerts} />
              <PracticeGapAlert gaps={practiceGaps} />
              {weaknessAlerts.length === 0 && practiceGaps.length === 0 && (
                <ThemedText style={styles.noAlerts}>
                  苦手配置・偏りはありません
                </ThemedText>
              )}
            </ThemedView>

            {/* ショット種別 */}
            <ThemedView style={styles.section}>
              <ShotTypeStats stats={shotTypeStats} />
            </ThemedView>

            {/* 配置別ランキング */}
            <ThemedView style={styles.section}>
              <PositionRankingList stats={positionStats} weaknessIds={weaknessIds} />
            </ThemedView>
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  section: { marginBottom: 16 },
  sectionTitle: { marginBottom: 8 },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyText: { fontSize: 16, opacity: 0.5 },
  emptySubtext: { fontSize: 14, opacity: 0.4 },
  noAlerts: { fontSize: 14, opacity: 0.4, textAlign: 'center', paddingVertical: 8 },
});
