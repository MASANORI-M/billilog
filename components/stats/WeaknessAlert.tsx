import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { WeaknessAlert as WeaknessAlertType } from '@/lib/alert-calculator';

interface Props {
  alerts: WeaknessAlertType[];
}

export default function WeaknessAlert({ alerts }: Props) {
  if (alerts.length === 0) return null;

  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>
        苦手配置
      </ThemedText>
      {alerts.map((alert) => (
        <View key={alert.positionId} style={styles.card}>
          <View style={styles.badge}>
            <ThemedText style={styles.badgeText}>!</ThemedText>
          </View>
          <View style={styles.info}>
            <ThemedText type="defaultSemiBold" numberOfLines={1}>
              {alert.positionName}
            </ThemedText>
            <ThemedText style={styles.detail}>
              {(alert.previousRate * 100).toFixed(0)}% → {(alert.recentRate * 100).toFixed(0)}%
              （{(alert.decline * 100).toFixed(0)}%低下）
            </ThemedText>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  title: { marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(204,51,51,0.08)',
    borderLeftWidth: 3,
    borderLeftColor: '#CC3333',
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#CC3333',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  info: { flex: 1 },
  detail: { fontSize: 13, opacity: 0.7, marginTop: 2 },
});
