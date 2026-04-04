import React from 'react';
import { View, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { BilliardTable } from '@/components/table';
import type { Position } from '@/types/models';

interface Props {
  positions: Position[];
  onPress: (position: Position) => void;
}

export default function RecentPositions({ positions, onPress }: Props) {
  if (positions.length === 0) return null;

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        最近の配置
      </ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {positions.map((pos) => (
          <TouchableOpacity
            key={pos.id}
            style={styles.card}
            onPress={() => onPress(pos)}
            activeOpacity={0.7}
          >
            <BilliardTable
              mode="readonly"
              balls={pos.balls}
              targetPocket={pos.targetPocket}
              size="thumbnail"
            />
            <ThemedText style={styles.name} numberOfLines={1}>
              {pos.name}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 8, paddingLeft: 16 },
  title: { marginBottom: 8 },
  card: {
    width: 130,
    marginRight: 10,
    padding: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(128,128,128,0.08)',
    alignItems: 'center',
  },
  name: { fontSize: 12, marginTop: 6 },
});
