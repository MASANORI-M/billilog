import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BilliardTable } from '@/components/table';
import type { Position } from '@/types/models';

interface Props {
  visible: boolean;
  positions: Position[];
  onSelect: (position: Position) => void;
  onClose: () => void;
}

export default function PositionPicker({ visible, positions, onSelect, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="subtitle">配置を選択</ThemedText>
          <TouchableOpacity onPress={onClose}>
            <ThemedText style={styles.closeButton}>閉じる</ThemedText>
          </TouchableOpacity>
        </View>

        {positions.length === 0 ? (
          <View style={styles.empty}>
            <ThemedText style={styles.emptyText}>
              配置が登録されていません
            </ThemedText>
            <ThemedText style={styles.emptySubtext}>
              「配置」タブから配置を登録してください
            </ThemedText>
          </View>
        ) : (
          <FlatList
            data={positions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => onSelect(item)}
                activeOpacity={0.7}
              >
                <View style={styles.thumbnail}>
                  <BilliardTable
                    mode="readonly"
                    balls={item.balls}
                    targetPocket={item.targetPocket}
                    size="thumbnail"
                  />
                </View>
                <View style={styles.info}>
                  <ThemedText type="defaultSemiBold" numberOfLines={1}>
                    {item.name}
                  </ThemedText>
                  <ThemedText style={styles.difficulty}>
                    {'\u2605'.repeat(item.difficulty)}
                    {'\u2606'.repeat(5 - item.difficulty)}
                  </ThemedText>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(128,128,128,0.3)',
  },
  closeButton: { fontSize: 16, color: '#0a7ea4' },
  card: {
    flexDirection: 'row',
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(128,128,128,0.08)',
  },
  thumbnail: { marginRight: 12 },
  info: { flex: 1, justifyContent: 'center', gap: 4 },
  difficulty: { fontSize: 14, color: '#FFD700' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyText: { fontSize: 16, opacity: 0.5 },
  emptySubtext: { fontSize: 14, opacity: 0.4 },
});
