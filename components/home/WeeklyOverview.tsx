import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { DailyStat } from '@/types/models';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Props {
  dailyStats: DailyStat[];
  weekDates: string[]; // 7日分の YYYY-MM-DD 配列
}

export default function WeeklyOverview({ dailyStats, weekDates }: Props) {
  const statsMap = new Map(dailyStats.map((s) => [s.date, s]));
  const maxTotal = Math.max(1, ...dailyStats.map((s) => s.total));

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        今週の記録
      </ThemedText>
      <View style={styles.grid}>
        {weekDates.map((date, i) => {
          const stat = statsMap.get(date);
          const total = stat?.total ?? 0;
          const barHeight = total > 0 ? (total / maxTotal) * 60 + 4 : 4;

          return (
            <View key={date} style={styles.day}>
              <ThemedText style={styles.count}>{total > 0 ? total : ''}</ThemedText>
              <View style={styles.barContainer}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: total > 0 ? '#0a7ea4' : 'rgba(128,128,128,0.2)',
                    },
                  ]}
                />
              </View>
              <ThemedText style={styles.dayLabel}>{DAY_LABELS[i]}</ThemedText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(128,128,128,0.08)',
  },
  title: { marginBottom: 12 },
  grid: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' },
  day: { alignItems: 'center', width: 36 },
  count: { fontSize: 11, fontWeight: '600', marginBottom: 4, minHeight: 14 },
  barContainer: { width: 20, justifyContent: 'flex-end' },
  bar: { width: 20, borderRadius: 4 },
  dayLabel: { fontSize: 11, opacity: 0.5, marginTop: 4 },
});
