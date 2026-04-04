import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { PositionStat } from '@/types/models';

interface Props {
  stats: PositionStat[];
  weaknessIds: Set<string>;
}

export default function PositionRankingList({ stats, weaknessIds }: Props) {
  if (stats.length === 0) {
    return (
      <View style={styles.empty}>
        <ThemedText style={styles.emptyText}>データがありません</ThemedText>
      </View>
    );
  }

  // 成功率が低い順にソート
  const sorted = [...stats].sort((a, b) => a.rate - b.rate);

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        配置別成功率（低い順）
      </ThemedText>
      {sorted.map((stat) => {
        const pct = Math.round(stat.rate * 100);
        const isWeak = weaknessIds.has(stat.positionId);
        return (
          <View
            key={stat.positionId}
            style={[styles.card, isWeak && styles.cardWeak]}
          >
            <View style={styles.nameRow}>
              {isWeak && <ThemedText style={styles.alertIcon}>!</ThemedText>}
              <ThemedText type="defaultSemiBold" numberOfLines={1} style={styles.name}>
                {stat.positionName}
              </ThemedText>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.barContainer}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${pct}%` },
                    pct < 50 && styles.barDanger,
                  ]}
                />
              </View>
              <ThemedText style={[styles.pct, pct < 50 && styles.pctDanger]}>
                {pct}%
              </ThemedText>
              <ThemedText style={styles.count}>
                {stat.success}/{stat.total}
              </ThemedText>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  title: { marginBottom: 10 },
  card: {
    padding: 12,
    marginBottom: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(128,128,128,0.06)',
  },
  cardWeak: {
    borderLeftWidth: 3,
    borderLeftColor: '#CC3333',
    backgroundColor: 'rgba(204,51,51,0.05)',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  alertIcon: {
    color: '#CC3333',
    fontWeight: 'bold',
    fontSize: 16,
    marginRight: 6,
  },
  name: { flex: 1 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  barContainer: {
    flex: 1,
    height: 12,
    backgroundColor: 'rgba(128,128,128,0.15)',
    borderRadius: 3,
    marginRight: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#1B8A4A',
    borderRadius: 3,
  },
  barDanger: { backgroundColor: '#CC3333' },
  pct: { width: 38, fontSize: 14, fontWeight: '700', textAlign: 'right' },
  pctDanger: { color: '#CC3333' },
  count: { width: 48, fontSize: 12, opacity: 0.5, textAlign: 'right' },
  empty: { paddingVertical: 20, alignItems: 'center' },
  emptyText: { opacity: 0.4 },
});
