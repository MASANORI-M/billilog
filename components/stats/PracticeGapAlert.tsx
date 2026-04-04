import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { PracticeGap } from '@/lib/alert-calculator';

interface Props {
  gaps: PracticeGap[];
}

export default function PracticeGapAlert({ gaps }: Props) {
  if (gaps.length === 0) return null;

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        練習できていない配置
      </ThemedText>
      {gaps.map((gap) => (
        <View key={gap.positionId} style={styles.card}>
          <ThemedText type="defaultSemiBold" numberOfLines={1} style={styles.name}>
            {gap.positionName}
          </ThemedText>
          <ThemedText style={styles.count}>
            直近30日: {gap.count}回（平均{gap.averageCount.toFixed(0)}回）
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  title: { marginBottom: 8 },
  card: {
    padding: 12,
    marginBottom: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(255,165,0,0.08)',
    borderLeftWidth: 3,
    borderLeftColor: '#FFA500',
  },
  name: { marginBottom: 2 },
  count: { fontSize: 13, opacity: 0.7 },
});
