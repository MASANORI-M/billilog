import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface Props {
  date: string;
  total: number;
  success: number;
  rate: number;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function TodaySummaryCard({ date, total, success, rate }: Props) {
  const hasData = total > 0;

  return (
    <View style={styles.card}>
      <ThemedText style={styles.date}>{formatDate(date)}</ThemedText>
      {hasData ? (
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <ThemedText style={styles.statValue}>{total}</ThemedText>
            <ThemedText style={styles.statLabel}>試行数</ThemedText>
          </View>
          <View style={styles.stat}>
            <ThemedText style={[styles.statValue, styles.successValue]}>{success}</ThemedText>
            <ThemedText style={styles.statLabel}>成功</ThemedText>
          </View>
          <View style={styles.stat}>
            <ThemedText style={[styles.statValue, styles.rateValue]}>
              {(rate * 100).toFixed(1)}%
            </ThemedText>
            <ThemedText style={styles.statLabel}>成功率</ThemedText>
          </View>
        </View>
      ) : (
        <ThemedText style={styles.noData}>まだ記録がありません</ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(128,128,128,0.08)',
  },
  date: { fontSize: 14, opacity: 0.6, marginBottom: 8 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 26, fontWeight: 'bold' },
  successValue: { color: '#1B8A4A' },
  rateValue: { color: '#0a7ea4' },
  statLabel: { fontSize: 12, opacity: 0.6, marginTop: 2 },
  noData: { textAlign: 'center', opacity: 0.4, paddingVertical: 8 },
});
