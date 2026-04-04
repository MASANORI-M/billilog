import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { exportCsv } from '@/lib/csv-exporter';

type ExportPeriod = 'all' | '7d' | '30d';

const PERIOD_LABELS: Record<ExportPeriod, string> = {
  all: '全期間',
  '7d': '直近7日',
  '30d': '直近30日',
};

function getDateFrom(period: ExportPeriod): string | undefined {
  if (period === 'all') return undefined;
  const days = period === '7d' ? 7 : 30;
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export default function ExportButton() {
  const [period, setPeriod] = useState<ExportPeriod>('all');
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportCsv(getDateFrom(period));
    } catch (e) {
      Alert.alert('エクスポートエラー', e instanceof Error ? e.message : 'エクスポートに失敗しました');
    } finally {
      setExporting(false);
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        練習記録をエクスポート
      </ThemedText>

      {/* 期間選択 */}
      <View style={styles.periodRow}>
        {(Object.keys(PERIOD_LABELS) as ExportPeriod[]).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.periodChip, period === p && styles.periodChipActive]}
            onPress={() => setPeriod(p)}
          >
            <ThemedText style={[styles.periodText, period === p && styles.periodTextActive]}>
              {PERIOD_LABELS[p]}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      {/* エクスポートボタン */}
      <TouchableOpacity
        style={[styles.exportButton, exporting && styles.exportButtonDisabled]}
        onPress={handleExport}
        disabled={exporting}
      >
        {exporting ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <ThemedText style={styles.exportText}>CSVエクスポート</ThemedText>
        )}
      </TouchableOpacity>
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
  periodRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  periodChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#888',
    alignItems: 'center',
  },
  periodChipActive: { backgroundColor: '#0a7ea4', borderColor: '#0a7ea4' },
  periodText: { fontSize: 13 },
  periodTextActive: { color: '#FFF' },
  exportButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  exportButtonDisabled: { opacity: 0.5 },
  exportText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
