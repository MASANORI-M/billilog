import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface Props {
  total: number;
  success: number;
}

export default function AttemptCounter({ total, success }: Props) {
  const rate = total > 0 ? ((success / total) * 100).toFixed(1) : '—';

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <ThemedText style={styles.value}>{total}</ThemedText>
        <ThemedText style={styles.label}>試行</ThemedText>
      </View>
      <View style={styles.stat}>
        <ThemedText style={[styles.value, styles.successValue]}>{success}</ThemedText>
        <ThemedText style={styles.label}>成功</ThemedText>
      </View>
      <View style={styles.stat}>
        <ThemedText style={[styles.value, styles.rateValue]}>
          {rate}{total > 0 ? '%' : ''}
        </ThemedText>
        <ThemedText style={styles.label}>成功率</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(128,128,128,0.08)',
  },
  stat: {
    alignItems: 'center',
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  successValue: {
    color: '#1B8A4A',
  },
  rateValue: {
    color: '#0a7ea4',
  },
  label: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
});
