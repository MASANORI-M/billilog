import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PracticeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">練習記録</ThemedText>
      <ThemedText>練習記録画面（007 で実装予定）</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
