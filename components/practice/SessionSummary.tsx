import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import AttemptCounter from './AttemptCounter';

interface Props {
  visible: boolean;
  total: number;
  success: number;
  onSave: (memo: string) => void;
  onCancel: () => void;
}

export default function SessionSummary({ visible, total, success, onSave, onCancel }: Props) {
  const [memo, setMemo] = useState('');
  const textColor = useThemeColor({}, 'text');

  const handleSave = () => {
    onSave(memo);
    setMemo('');
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <ThemedView style={styles.dialog}>
          <ThemedText type="subtitle" style={styles.title}>
            セッション終了
          </ThemedText>

          <AttemptCounter total={total} success={success} />

          <View style={styles.memoField}>
            <ThemedText type="defaultSemiBold">セッションメモ</ThemedText>
            <TextInput
              style={[styles.memoInput, { color: textColor, borderColor: textColor + '33' }]}
              value={memo}
              onChangeText={setMemo}
              placeholder="今日の練習メモ..."
              placeholderTextColor={textColor + '66'}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <ThemedText style={styles.cancelText}>続ける</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <ThemedText style={styles.saveText}>保存して終了</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  dialog: {
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  title: { textAlign: 'center' },
  memoField: { gap: 4 },
  memoInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  buttonRow: { flexDirection: 'row', gap: 12 },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#888',
    alignItems: 'center',
  },
  cancelText: { fontSize: 15, fontWeight: '600' },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
  },
  saveText: { fontSize: 15, fontWeight: '600', color: '#FFF' },
});
