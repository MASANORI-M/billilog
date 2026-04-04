import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export type Period = 'all' | '7d' | '30d';

const PERIOD_LABELS: Record<Period, string> = {
  all: '全期間',
  '7d': '7日',
  '30d': '30日',
};

interface Props {
  value: Period;
  onChange: (period: Period) => void;
}

export default function PeriodFilter({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      {(Object.keys(PERIOD_LABELS) as Period[]).map((period) => (
        <TouchableOpacity
          key={period}
          style={[styles.chip, value === period && styles.chipActive]}
          onPress={() => onChange(period)}
        >
          <ThemedText style={[styles.chipText, value === period && styles.chipTextActive]}>
            {PERIOD_LABELS[period]}
          </ThemedText>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#888',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#0a7ea4',
    borderColor: '#0a7ea4',
  },
  chipText: { fontSize: 14, fontWeight: '600' },
  chipTextActive: { color: '#FFF' },
});
