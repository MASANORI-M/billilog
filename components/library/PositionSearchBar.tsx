import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function PositionSearchBar({ value, onChangeText }: Props) {
  const textColor = useThemeColor({}, 'text');

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, { color: textColor, borderColor: textColor + '33' }]}
        value={value}
        onChangeText={onChangeText}
        placeholder="配置名・タグで検索..."
        placeholderTextColor={textColor + '66'}
        clearButtonMode="while-editing"
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
  },
});
