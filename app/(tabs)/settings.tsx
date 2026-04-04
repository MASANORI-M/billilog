import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import ExportButton from '@/components/settings/ExportButton';
import ThemeSetting, { type ThemeMode } from '@/components/settings/ThemeSetting';

const THEME_KEY = 'billilog_theme';

export default function SettingsScreen() {
  const [theme, setTheme] = useState<ThemeMode>('system');

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((val) => {
      if (val === 'light' || val === 'dark' || val === 'system') {
        setTheme(val);
      }
    });
  }, []);

  const handleThemeChange = useCallback((mode: ThemeMode) => {
    setTheme(mode);
    AsyncStorage.setItem(THEME_KEY, mode);
  }, []);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* データ */}
        <ThemedText type="subtitle" style={styles.sectionHeader}>
          データ
        </ThemedText>
        <ExportButton />

        {/* 表示 */}
        <ThemedText type="subtitle" style={styles.sectionHeader}>
          表示
        </ThemedText>
        <ThemeSetting value={theme} onChange={handleThemeChange} />

        {/* アプリ情報 */}
        <ThemedText type="subtitle" style={styles.sectionHeader}>
          アプリ情報
        </ThemedText>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>バージョン</ThemedText>
            <ThemedText style={styles.infoValue}>{appVersion}</ThemedText>
          </View>
        </View>

        {/* 将来予定 */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>アカウント</ThemedText>
            <ThemedText style={styles.infoValueMuted}>準備中</ThemedText>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 8 },
  sectionHeader: { marginTop: 16, marginBottom: 4 },
  infoCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(128,128,128,0.06)',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 15 },
  infoValue: { fontSize: 15, fontWeight: '600' },
  infoValueMuted: { fontSize: 15, opacity: 0.4 },
});
