import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface Props {
  onSuccess: () => void;
  onFail: () => void;
  disabled: boolean;
}

export default function RecordButtons({ onSuccess, onFail, disabled }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.successButton, disabled && styles.disabled]}
        onPress={onSuccess}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <ThemedText style={styles.buttonIcon}>○</ThemedText>
        <ThemedText style={styles.buttonLabel}>成功</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.failButton, disabled && styles.disabled]}
        onPress={onFail}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <ThemedText style={styles.buttonIcon}>×</ThemedText>
        <ThemedText style={styles.buttonLabel}>失敗</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    borderRadius: 16,
  },
  successButton: {
    backgroundColor: '#1B8A4A',
  },
  failButton: {
    backgroundColor: '#CC3333',
  },
  disabled: {
    opacity: 0.4,
  },
  buttonIcon: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFF',
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    marginTop: 4,
  },
});
