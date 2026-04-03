import React, { useRef, useCallback, useMemo } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import PositionForm from '@/components/position/PositionForm';
import type { PositionFormHandle, FormData } from '@/components/position/PositionForm';
import { usePositionStore } from '@/store/position-store';

export default function PositionModalScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const formRef = useRef<PositionFormHandle>(null);

  const positions = usePositionStore((s) => s.positions);
  const addPosition = usePositionStore((s) => s.addPosition);
  const updatePosition = usePositionStore((s) => s.updatePosition);

  const editTarget = useMemo(
    () => (id ? positions.find((p) => p.id === id) : undefined),
    [id, positions],
  );

  const existingTags = useMemo(() => {
    const tagSet = new Set<string>();
    positions.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [positions]);

  const isEdit = !!editTarget;

  const handleSave = useCallback(
    async (data: FormData) => {
      if (isEdit && id) {
        await updatePosition(id, data);
      } else {
        await addPosition(data);
      }
      router.back();
    },
    [isEdit, id, addPosition, updatePosition, router],
  );

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: isEdit ? '配置編集' : '配置登録',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <ThemedText style={styles.headerButton}>キャンセル</ThemedText>
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={() => formRef.current?.save()}>
              <ThemedText style={[styles.headerButton, styles.saveButton]}>
                保存
              </ThemedText>
            </TouchableOpacity>
          ),
        }}
      />
      <PositionForm
        ref={formRef}
        initial={editTarget}
        existingTags={existingTags}
        onSave={handleSave}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerButton: { fontSize: 16, paddingHorizontal: 4 },
  saveButton: { fontWeight: '600', color: '#0a7ea4' },
});
