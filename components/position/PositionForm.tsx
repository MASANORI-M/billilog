import React, { useState, useCallback, useImperativeHandle, forwardRef } from 'react';
import { View, TextInput, ScrollView, StyleSheet, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { BilliardTable } from '@/components/table';
import BallSelector from './BallSelector';
import ShotTypeSelector from './ShotTypeSelector';
import DifficultySelector from './DifficultySelector';
import TagInput from './TagInput';
import type { Ball, ShotType, Position } from '@/types/models';

export interface FormData {
  name: string;
  balls: Ball[];
  targetPocket: number | null;
  shotTypes: ShotType[];
  difficulty: number;
  tags: string[];
  memo: string;
}

export interface PositionFormHandle {
  save: () => void;
}

interface Props {
  initial?: Position;
  existingTags: string[];
  onSave: (data: FormData) => void;
}

let ballIdCounter = 0;
function nextBallId() {
  return `ball_${Date.now()}_${ballIdCounter++}`;
}

const PositionForm = forwardRef<PositionFormHandle, Props>(function PositionForm(
  { initial, existingTags, onSave },
  ref,
) {
  const textColor = useThemeColor({}, 'text');

  const [name, setName] = useState(initial?.name ?? '');
  const [balls, setBalls] = useState<Ball[]>(initial?.balls ?? []);
  const [targetPocket, setTargetPocket] = useState<number | null>(
    initial?.targetPocket ?? null,
  );
  const [shotTypes, setShotTypes] = useState<ShotType[]>(initial?.shotTypes ?? []);
  const [difficulty, setDifficulty] = useState(initial?.difficulty ?? 3);
  const [tags, setTags] = useState<string[]>(initial?.tags ?? []);
  const [memo, setMemo] = useState(initial?.memo ?? '');

  const handleAddBall = useCallback((type: 'cue' | 'object', number?: number) => {
    const newBall: Ball = {
      id: nextBallId(),
      type,
      number,
      x: 0.5,
      y: 0.5,
    };
    setBalls((prev) => [...prev, newBall]);
  }, []);

  const handleRemoveBall = useCallback((id: string) => {
    setBalls((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const handleBallMove = useCallback((id: string, x: number, y: number) => {
    setBalls((prev) => prev.map((b) => (b.id === id ? { ...b, x, y } : b)));
  }, []);

  const handlePocketSelect = useCallback((index: number) => {
    setTargetPocket((prev) => (prev === index ? null : index));
  }, []);

  const validate = useCallback((): string | null => {
    if (!name.trim()) return '配置名を入力してください';
    if (!balls.some((b) => b.type === 'cue')) return '手球を配置してください';
    if (!balls.some((b) => b.type === 'object')) return '的球を最低1つ配置してください';
    return null;
  }, [name, balls]);

  const handleSave = useCallback(() => {
    const error = validate();
    if (error) {
      Alert.alert('入力エラー', error);
      return;
    }
    onSave({ name: name.trim(), balls, targetPocket, shotTypes, difficulty, tags, memo });
  }, [name, balls, targetPocket, shotTypes, difficulty, tags, memo, validate, onSave]);

  useImperativeHandle(ref, () => ({ save: handleSave }), [handleSave]);

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      {/* 配置名 */}
      <View style={styles.field}>
        <ThemedText type="defaultSemiBold">配置名</ThemedText>
        <TextInput
          style={[styles.textInput, { color: textColor, borderColor: textColor + '33' }]}
          value={name}
          onChangeText={setName}
          placeholder="例：サイドポケットカット"
          placeholderTextColor={textColor + '66'}
        />
      </View>

      {/* テーブル */}
      <BilliardTable
        mode="interactive"
        balls={balls}
        targetPocket={targetPocket}
        onBallMove={handleBallMove}
        onPocketSelect={handlePocketSelect}
      />

      {/* ボール追加 */}
      <BallSelector balls={balls} onAddBall={handleAddBall} onRemoveBall={handleRemoveBall} />

      {/* ショット種別 */}
      <ShotTypeSelector selected={shotTypes} onChange={setShotTypes} />

      {/* 難易度 */}
      <DifficultySelector value={difficulty} onChange={setDifficulty} />

      {/* タグ */}
      <TagInput tags={tags} existingTags={existingTags} onChange={setTags} />

      {/* メモ */}
      <View style={styles.field}>
        <ThemedText type="defaultSemiBold">メモ</ThemedText>
        <TextInput
          style={[
            styles.textInput,
            styles.memoInput,
            { color: textColor, borderColor: textColor + '33' },
          ]}
          value={memo}
          onChangeText={setMemo}
          placeholder="自由メモ..."
          placeholderTextColor={textColor + '66'}
          multiline
          numberOfLines={3}
        />
      </View>

      {/* 下部余白 */}
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
});

export default PositionForm;

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  field: { marginVertical: 8 },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginTop: 4,
  },
  memoInput: { minHeight: 80, textAlignVertical: 'top' },
  bottomSpacer: { height: 40 },
});
