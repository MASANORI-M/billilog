import React from 'react';
import { View, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export type SortKey = 'createdAt' | 'difficulty' | 'name';

interface Props {
  difficulty: number | null;
  sortBy: SortKey;
  onDifficultyChange: (value: number | null) => void;
  onSortChange: (value: SortKey) => void;
}

const SORT_LABELS: Record<SortKey, string> = {
  createdAt: '作成日',
  difficulty: '難易度',
  name: '名前',
};

export default function PositionFilter({
  difficulty,
  sortBy,
  onDifficultyChange,
  onSortChange,
}: Props) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        {/* 難易度フィルタ */}
        <ThemedText style={styles.sectionLabel}>難易度:</ThemedText>
        <TouchableOpacity
          style={[styles.chip, difficulty === null && styles.chipActive]}
          onPress={() => onDifficultyChange(null)}
        >
          <ThemedText style={[styles.chipText, difficulty === null && styles.chipTextActive]}>
            全て
          </ThemedText>
        </TouchableOpacity>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.chip, difficulty === n && styles.chipActive]}
            onPress={() => onDifficultyChange(difficulty === n ? null : n)}
          >
            <ThemedText
              style={[styles.chipText, difficulty === n && styles.chipTextActive]}
            >
              {'\u2605'.repeat(n)}
            </ThemedText>
          </TouchableOpacity>
        ))}

        <View style={styles.separator} />

        {/* 並び替え */}
        <ThemedText style={styles.sectionLabel}>並び替え:</ThemedText>
        {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
          <TouchableOpacity
            key={key}
            style={[styles.chip, sortBy === key && styles.chipActive]}
            onPress={() => onSortChange(key)}
          >
            <ThemedText
              style={[styles.chipText, sortBy === key && styles.chipTextActive]}
            >
              {SORT_LABELS[key]}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 4 },
  scroll: { paddingHorizontal: 16 },
  sectionLabel: { fontSize: 12, opacity: 0.6, alignSelf: 'center', marginRight: 6 },
  chip: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
  },
  chipActive: { backgroundColor: '#0a7ea4', borderColor: '#0a7ea4' },
  chipText: { fontSize: 12 },
  chipTextActive: { color: '#FFF' },
  separator: { width: 12 },
});
