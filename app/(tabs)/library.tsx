import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { FlatList, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import PositionSearchBar from '@/components/library/PositionSearchBar';
import PositionFilter, { type SortKey } from '@/components/library/PositionFilter';
import PositionCard from '@/components/library/PositionCard';
import { usePositionStore } from '@/store/position-store';
import type { Position } from '@/types/models';

export default function LibraryScreen() {
  const router = useRouter();
  const positions = usePositionStore((s) => s.positions);
  const fetchPositions = usePositionStore((s) => s.fetchPositions);
  const deletePosition = usePositionStore((s) => s.deletePosition);
  const isLoading = usePositionStore((s) => s.isLoading);

  const [searchText, setSearchText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>('createdAt');

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const filtered = useMemo(() => {
    let result = [...positions];

    // テキスト検索
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.memo.toLowerCase().includes(q),
      );
    }

    // 難易度フィルタ
    if (difficultyFilter != null) {
      result = result.filter((p) => p.difficulty === difficultyFilter);
    }

    // 並び替え
    result.sort((a, b) => {
      switch (sortBy) {
        case 'createdAt':
          return b.createdAt.localeCompare(a.createdAt);
        case 'difficulty':
          return b.difficulty - a.difficulty;
        case 'name':
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [positions, searchText, difficultyFilter, sortBy]);

  const handlePress = useCallback(
    (position: Position) => {
      router.push({ pathname: '/position-modal', params: { id: position.id } });
    },
    [router],
  );

  const handleDelete = useCallback(
    (position: Position) => {
      Alert.alert('配置を削除', `「${position.name}」を削除しますか？`, [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '削除',
          style: 'destructive',
          onPress: () => deletePosition(position.id),
        },
      ]);
    },
    [deletePosition],
  );

  const handleAdd = useCallback(() => {
    router.push('/position-modal');
  }, [router]);

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: '配置ライブラリ',
          headerRight: () => (
            <TouchableOpacity onPress={handleAdd}>
              <ThemedText style={styles.addButton}>+</ThemedText>
            </TouchableOpacity>
          ),
        }}
      />

      <PositionSearchBar value={searchText} onChangeText={setSearchText} />
      <PositionFilter
        difficulty={difficultyFilter}
        sortBy={sortBy}
        onDifficultyChange={setDifficultyFilter}
        onSortChange={setSortBy}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PositionCard
            position={item}
            onPress={() => handlePress(item)}
            onLongPress={() => handleDelete(item)}
          />
        )}
        ListEmptyComponent={
          <ThemedView style={styles.empty}>
            <ThemedText style={styles.emptyText}>
              {isLoading ? '読み込み中...' : '配置がありません'}
            </ThemedText>
            {!isLoading && (
              <TouchableOpacity style={styles.emptyButton} onPress={handleAdd}>
                <ThemedText style={styles.emptyButtonText}>
                  配置を登録する
                </ThemedText>
              </TouchableOpacity>
            )}
          </ThemedView>
        }
        contentContainerStyle={filtered.length === 0 ? styles.emptyList : undefined}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  addButton: { fontSize: 28, fontWeight: '300', paddingHorizontal: 8 },
  empty: { alignItems: 'center', gap: 16 },
  emptyText: { fontSize: 16, opacity: 0.5 },
  emptyButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  emptyButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
});
