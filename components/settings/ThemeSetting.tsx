import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_LABELS: Record<ThemeMode, string> = {
  light: 'ライト',
  dark: 'ダーク',
  system: '自動',
};

interface Props {
  value: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

export default function ThemeSetting({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        テーマ
      </ThemedText>
      <View style={styles.row}>
        {(Object.keys(THEME_LABELS) as ThemeMode[]).map((mode) => (
          <TouchableOpacity
            key={mode}
            style={[styles.chip, value === mode && styles.chipActive]}
            onPress={() => onChange(mode)}
          >
            <ThemedText style={[styles.chipText, value === mode && styles.chipTextActive]}>
              {THEME_LABELS[mode]}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(128,128,128,0.06)',
  },
  title: { marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#888',
    alignItems: 'center',
  },
  chipActive: { backgroundColor: '#0a7ea4', borderColor: '#0a7ea4' },
  chipText: { fontSize: 14, fontWeight: '600' },
  chipTextActive: { color: '#FFF' },
});
