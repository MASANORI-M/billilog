import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BilliardTable } from '@/components/table';
import RecordButtons from '@/components/practice/RecordButtons';
import AttemptCounter from '@/components/practice/AttemptCounter';
import PositionPicker from '@/components/practice/PositionPicker';
import SessionSummary from '@/components/practice/SessionSummary';
import { useSessionStore } from '@/store/session-store';
import { usePositionStore } from '@/store/position-store';
import type { Position } from '@/types/models';

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function PracticeScreen() {
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);

  // Stores
  const currentSession = useSessionStore((s) => s.currentSession);
  const currentAttempts = useSessionStore((s) => s.currentAttempts);
  const startSession = useSessionStore((s) => s.startSession);
  const addAttempt = useSessionStore((s) => s.addAttempt);
  const undoLastAttempt = useSessionStore((s) => s.undoLastAttempt);
  const endSession = useSessionStore((s) => s.endSession);

  const positions = usePositionStore((s) => s.positions);
  const fetchPositions = usePositionStore((s) => s.fetchPositions);

  // セッション自動開始
  useEffect(() => {
    if (!currentSession) {
      startSession(todayString());
    }
    fetchPositions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 選択中配置の試行のみ抽出
  const positionAttempts = useMemo(() => {
    if (!selectedPosition) return [];
    return currentAttempts.filter((a) => a.positionId === selectedPosition.id);
  }, [currentAttempts, selectedPosition]);

  const total = positionAttempts.length;
  const success = positionAttempts.filter((a) => a.result === 1).length;

  // セッション全体の集計
  const sessionTotal = currentAttempts.length;
  const sessionSuccess = currentAttempts.filter((a) => a.result === 1).length;

  const handleRecord = useCallback(
    async (result: number) => {
      if (!selectedPosition) return;
      try {
        await addAttempt(selectedPosition.id, result);
      } catch {
        Alert.alert('エラー', 'セッションが開始されていません');
      }
    },
    [selectedPosition, addAttempt],
  );

  const handleUndo = useCallback(async () => {
    if (currentAttempts.length === 0) return;
    await undoLastAttempt();
  }, [currentAttempts, undoLastAttempt]);

  const handleSelectPosition = useCallback((position: Position) => {
    setSelectedPosition(position);
    setPickerVisible(false);
  }, []);

  const handleEndSession = useCallback(
    async (memo: string) => {
      await endSession(memo);
      setSummaryVisible(false);
      setSelectedPosition(null);
      // 新しいセッションを開始（同日なら再利用される）
      startSession(todayString());
    },
    [endSession, startSession],
  );

  return (
    <ThemedView style={styles.container}>
      {/* 配置選択エリア */}
      {selectedPosition ? (
        <View style={styles.positionArea}>
          <BilliardTable
            mode="readonly"
            balls={selectedPosition.balls}
            targetPocket={selectedPosition.targetPocket}
            size="full"
          />
          <View style={styles.positionInfo}>
            <ThemedText type="defaultSemiBold" numberOfLines={1}>
              {selectedPosition.name}
            </ThemedText>
            <ThemedText style={styles.difficulty}>
              {'\u2605'.repeat(selectedPosition.difficulty)}
              {'\u2606'.repeat(5 - selectedPosition.difficulty)}
            </ThemedText>
          </View>
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => setPickerVisible(true)}
          >
            <ThemedText style={styles.changeButtonText}>配置を変える</ThemedText>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.noPosition}>
          <ThemedText style={styles.noPositionText}>
            配置を選択して練習を始めましょう
          </ThemedText>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => setPickerVisible(true)}
          >
            <ThemedText style={styles.selectButtonText}>配置を選択</ThemedText>
          </TouchableOpacity>
        </View>
      )}

      {/* 成功率カウンター */}
      {selectedPosition && <AttemptCounter total={total} success={success} />}

      {/* ○×ボタン */}
      <RecordButtons
        onSuccess={() => handleRecord(1)}
        onFail={() => handleRecord(0)}
        disabled={!selectedPosition}
      />

      {/* アンドゥ & セッション終了 */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.undoButton, currentAttempts.length === 0 && styles.disabled]}
          onPress={handleUndo}
          disabled={currentAttempts.length === 0}
        >
          <ThemedText style={styles.undoText}>↩ 取り消し</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.endButton, sessionTotal === 0 && styles.disabled]}
          onPress={() => setSummaryVisible(true)}
          disabled={sessionTotal === 0}
        >
          <ThemedText style={styles.endText}>セッション終了</ThemedText>
        </TouchableOpacity>
      </View>

      {/* 配置選択モーダル */}
      <PositionPicker
        visible={pickerVisible}
        positions={positions}
        onSelect={handleSelectPosition}
        onClose={() => setPickerVisible(false)}
      />

      {/* セッション終了ダイアログ */}
      <SessionSummary
        visible={summaryVisible}
        total={sessionTotal}
        success={sessionSuccess}
        onSave={handleEndSession}
        onCancel={() => setSummaryVisible(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  positionArea: { paddingHorizontal: 16, paddingTop: 8 },
  positionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  difficulty: { fontSize: 14, color: '#FFD700' },
  changeButton: {
    alignSelf: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0a7ea4',
  },
  changeButtonText: { fontSize: 14, color: '#0a7ea4' },
  noPosition: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  noPositionText: { fontSize: 16, opacity: 0.5 },
  selectButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  selectButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
  },
  undoButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#888',
    alignItems: 'center',
  },
  undoText: { fontSize: 15 },
  endButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#CC3333',
    alignItems: 'center',
  },
  endText: { fontSize: 15, fontWeight: '600', color: '#FFF' },
  disabled: { opacity: 0.4 },
});
