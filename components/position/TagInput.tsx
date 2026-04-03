import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface Props {
  tags: string[];
  existingTags: string[];
  onChange: (tags: string[]) => void;
}

export default function TagInput({ tags, existingTags, onChange }: Props) {
  const [input, setInput] = useState('');
  const textColor = useThemeColor({}, 'text');
  const bgColor = useThemeColor({}, 'background');

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed]);
    }
    setInput('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  // 既存タグから未選択のものを候補表示
  const suggestions = existingTags.filter(
    (t) => !tags.includes(t) && t.toLowerCase().includes(input.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        タグ
      </ThemedText>

      {/* 選択済みタグ */}
      {tags.length > 0 && (
        <View style={styles.chipRow}>
          {tags.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={styles.chip}
              onPress={() => removeTag(tag)}
            >
              <ThemedText style={styles.chipText}>{tag} x</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* 入力欄 */}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { color: textColor, borderColor: textColor + '33' }]}
          value={input}
          onChangeText={setInput}
          placeholder="タグを入力..."
          placeholderTextColor={textColor + '66'}
          onSubmitEditing={() => addTag(input)}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addButton, !input.trim() && styles.addButtonDisabled]}
          onPress={() => addTag(input)}
          disabled={!input.trim()}
        >
          <ThemedText style={styles.addButtonText}>追加</ThemedText>
        </TouchableOpacity>
      </View>

      {/* 候補タグ */}
      {input.length > 0 && suggestions.length > 0 && (
        <View style={styles.suggestions}>
          {suggestions.slice(0, 5).map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[styles.suggestionChip, { backgroundColor: bgColor }]}
              onPress={() => addTag(tag)}
            >
              <ThemedText style={styles.suggestionText}>{tag}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  chip: {
    backgroundColor: '#0a7ea4',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: { fontSize: 12, color: '#FFF' },
  inputRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addButtonDisabled: { opacity: 0.4 },
  addButtonText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  suggestionChip: {
    borderWidth: 1,
    borderColor: '#0a7ea4',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  suggestionText: { fontSize: 12 },
});
