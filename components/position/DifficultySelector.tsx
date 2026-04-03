import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface Props {
  value: number; // 1-5
  onChange: (value: number) => void;
}

export default function DifficultySelector({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        難易度
      </ThemedText>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity key={n} onPress={() => onChange(n)} style={styles.star}>
            <ThemedText style={[styles.starText, n <= value && styles.starActive]}>
              {n <= value ? '\u2605' : '\u2606'}
            </ThemedText>
          </TouchableOpacity>
        ))}
        <ThemedText style={styles.valueText}>{value}/5</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  star: { paddingHorizontal: 4 },
  starText: { fontSize: 28, color: '#888' },
  starActive: { color: '#FFD700' },
  valueText: { marginLeft: 12, fontSize: 14, opacity: 0.6 },
});
