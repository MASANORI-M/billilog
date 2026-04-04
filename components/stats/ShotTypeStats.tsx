import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { SHOT_TYPE_LABELS } from '@/constants/shot-types';
import type { ShotTypeStat } from '@/types/models';

interface Props {
  stats: ShotTypeStat[];
}

export default function ShotTypeStats({ stats }: Props) {
  if (stats.length === 0) {
    return (
      <View style={styles.empty}>
        <ThemedText style={styles.emptyText}>データがありません</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        ショット種別成功率
      </ThemedText>
      {stats.map((stat) => {
        const pct = Math.round(stat.rate * 100);
        return (
          <View key={stat.shotType} style={styles.row}>
            <ThemedText style={styles.label} numberOfLines={1}>
              {SHOT_TYPE_LABELS[stat.shotType] ?? stat.shotType}
            </ThemedText>
            <View style={styles.barContainer}>
              <View style={[styles.barFill, { width: `${pct}%` }]} />
            </View>
            <ThemedText style={styles.pct}>{pct}%</ThemedText>
            <ThemedText style={styles.count}>({stat.total})</ThemedText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  title: { marginBottom: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: { width: 80, fontSize: 13 },
  barContainer: {
    flex: 1,
    height: 16,
    backgroundColor: 'rgba(128,128,128,0.15)',
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#0a7ea4',
    borderRadius: 4,
  },
  pct: { width: 38, fontSize: 13, fontWeight: '600', textAlign: 'right' },
  count: { width: 36, fontSize: 11, opacity: 0.5, textAlign: 'right' },
  empty: { paddingVertical: 20, alignItems: 'center' },
  emptyText: { opacity: 0.4 },
});
