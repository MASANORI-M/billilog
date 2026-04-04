import React, { useEffect, useMemo, useCallback } from 'react';
import { ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import TodaySummaryCard from '@/components/home/TodaySummaryCard';
import RecentPositions from '@/components/home/RecentPositions';
import WeeklyOverview from '@/components/home/WeeklyOverview';
import { useStatsStore } from '@/store/stats-store';
import { usePositionStore } from '@/store/position-store';
import type { Position } from '@/types/models';

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** 今週の月曜〜日曜の日付配列を返す */
function getWeekDates(): string[] {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon ...
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });
}

export default function HomeScreen() {
  const router = useRouter();

  const todayStats = useStatsStore((s) => s.todayStats);
  const dailyStats = useStatsStore((s) => s.dailyStats);
  const fetchTodayStats = useStatsStore((s) => s.fetchTodayStats);
  const fetchStats = useStatsStore((s) => s.fetchStats);

  const positions = usePositionStore((s) => s.positions);
  const fetchPositions = usePositionStore((s) => s.fetchPositions);

  const today = todayString();
  const weekDates = useMemo(() => getWeekDates(), []);

  useEffect(() => {
    fetchTodayStats(today);
    fetchStats(weekDates[0], weekDates[6]);
    fetchPositions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 最近の配置（更新日の新しい順、最大3件）
  const recentPositions = useMemo(() => {
    return [...positions]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 3);
  }, [positions]);

  const handleStartPractice = useCallback(() => {
    // practice タブ（index 2）に遷移
    router.push('/(tabs)/practice');
  }, [router]);

  const handlePositionPress = useCallback(
    (_position: Position) => {
      router.push('/(tabs)/practice');
    },
    [router],
  );

  const handleAddPosition = useCallback(() => {
    router.push('/position-modal');
  }, [router]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* 今日のサマリー */}
        <TodaySummaryCard
          date={today}
          total={todayStats.total}
          success={todayStats.success}
          rate={todayStats.rate}
        />

        {/* 練習開始ボタン */}
        <TouchableOpacity style={styles.ctaButton} onPress={handleStartPractice}>
          <ThemedText style={styles.ctaText}>練習を始める</ThemedText>
        </TouchableOpacity>

        {/* 配置0件の場合 */}
        {positions.length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText style={styles.emptyText}>
              まだ配置が登録されていません
            </ThemedText>
            <TouchableOpacity style={styles.addButton} onPress={handleAddPosition}>
              <ThemedText style={styles.addButtonText}>配置を登録する</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        ) : (
          <>
            {/* 最近の配置 */}
            <RecentPositions
              positions={recentPositions}
              onPress={handlePositionPress}
            />

            {/* 今週の記録 */}
            <WeeklyOverview dailyStats={dailyStats} weekDates={weekDates} />
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingTop: 8, paddingBottom: 32 },
  ctaButton: {
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 18,
    borderRadius: 14,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
  },
  ctaText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 12,
  },
  emptyText: { fontSize: 15, opacity: 0.5 },
  addButton: {
    borderWidth: 1,
    borderColor: '#0a7ea4',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  addButtonText: { color: '#0a7ea4', fontSize: 15, fontWeight: '600' },
});
