import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { SHOT_TYPE_LABELS, SHOT_TYPES } from '@/constants/shot-types';
import type { ShotType } from '@/types/models';

interface Props {
  selected: ShotType[];
  onChange: (types: ShotType[]) => void;
}

export default function ShotTypeSelector({ selected, onChange }: Props) {
  const toggle = (type: ShotType) => {
    if (selected.includes(type)) {
      onChange(selected.filter((t) => t !== type));
    } else {
      onChange([...selected, type]);
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        ショット種別
      </ThemedText>
      <View style={styles.grid}>
        {SHOT_TYPES.map((type) => {
          const active = selected.includes(type);
          return (
            <TouchableOpacity
              key={type}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => toggle(type)}
            >
              <ThemedText
                style={[styles.chipText, active && styles.chipTextActive]}
              >
                {SHOT_TYPE_LABELS[type]}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: '#0a7ea4',
    borderColor: '#0a7ea4',
  },
  chipText: { fontSize: 13 },
  chipTextActive: { color: '#FFF' },
});
