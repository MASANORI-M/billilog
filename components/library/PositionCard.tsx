import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { BilliardTable } from '@/components/table';
import type { Position } from '@/types/models';

interface Props {
  position: Position;
  onPress: () => void;
  onLongPress: () => void;
}

export default function PositionCard({ position, onPress, onLongPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.thumbnail}>
        <BilliardTable
          mode="readonly"
          balls={position.balls}
          targetPocket={position.targetPocket}
          size="thumbnail"
        />
      </View>
      <View style={styles.info}>
        <ThemedText type="defaultSemiBold" numberOfLines={1}>
          {position.name}
        </ThemedText>
        <ThemedText style={styles.difficulty}>
          {'\u2605'.repeat(position.difficulty)}
          {'\u2606'.repeat(5 - position.difficulty)}
        </ThemedText>
        {position.tags.length > 0 && (
          <View style={styles.tagRow}>
            {position.tags.slice(0, 3).map((tag) => (
              <View key={tag} style={styles.tag}>
                <ThemedText style={styles.tagText}>{tag}</ThemedText>
              </View>
            ))}
            {position.tags.length > 3 && (
              <ThemedText style={styles.moreTag}>
                +{position.tags.length - 3}
              </ThemedText>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  tag: {
    backgroundColor: 'rgba(10,126,164,0.15)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: { fontSize: 11 },
  moreTag: { fontSize: 11, opacity: 0.5, alignSelf: 'center' },
});
