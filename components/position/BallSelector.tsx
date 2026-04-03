import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { BALL_COLORS, CUE_BALL_COLOR, isStripeBall } from '@/constants/ball-colors';
import type { Ball } from '@/types/models';

interface Props {
  balls: Ball[];
  onAddBall: (type: 'cue' | 'object', number?: number) => void;
  onRemoveBall: (id: string) => void;
}

export default function BallSelector({ balls, onAddBall, onRemoveBall }: Props) {
  const hasCueBall = balls.some((b) => b.type === 'cue');
  const placedNumbers = new Set(
    balls.filter((b) => b.type === 'object').map((b) => b.number),
  );

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        ボール追加
      </ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {/* 手球 */}
        <TouchableOpacity
          style={[
            styles.ballButton,
            { backgroundColor: CUE_BALL_COLOR, borderColor: '#999' },
            hasCueBall && styles.placed,
          ]}
          onPress={() => (hasCueBall ? undefined : onAddBall('cue'))}
          disabled={hasCueBall}
        >
          <ThemedText style={[styles.ballText, { color: '#333' }]}>
            手
          </ThemedText>
        </TouchableOpacity>

        {/* 的球 1-15 */}
        {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
          const placed = placedNumbers.has(num);
          const color = BALL_COLORS[num] ?? '#888';
          const stripe = isStripeBall(num);
          return (
            <TouchableOpacity
              key={num}
              style={[
                styles.ballButton,
                { backgroundColor: color, borderColor: stripe ? '#FFF' : color },
                placed && styles.placed,
              ]}
              onPress={() => (placed ? undefined : onAddBall('object', num))}
              disabled={placed}
            >
              <ThemedText
                style={[
                  styles.ballText,
                  { color: num === 8 ? '#FFF' : '#000' },
                ]}
              >
                {num}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* 配置済みボール一覧（タップで削除） */}
      {balls.length > 0 && (
        <View style={styles.placedRow}>
          <ThemedText style={styles.subLabel}>
            配置済み（タップで削除）:
          </ThemedText>
          <View style={styles.chipRow}>
            {balls.map((b) => (
              <TouchableOpacity
                key={b.id}
                style={styles.chip}
                onPress={() => onRemoveBall(b.id)}
              >
                <ThemedText style={styles.chipText}>
                  {b.type === 'cue' ? '手球' : `${b.number}番`} x
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { marginBottom: 8 },
  ballButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  placed: { opacity: 0.3 },
  ballText: { fontSize: 12, fontWeight: 'bold' },
  placedRow: { marginTop: 8 },
  subLabel: { fontSize: 12, marginBottom: 4, opacity: 0.7 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  chip: {
    backgroundColor: '#555',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: { fontSize: 12, color: '#FFF' },
});
