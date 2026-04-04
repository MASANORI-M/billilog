import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CartesianChart, Bar, useChartPressState } from 'victory-native';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface DataPoint {
  week: string;
  rate: number;
  total: number;
}

interface Props {
  data: DataPoint[];
  height?: number;
}

export default function WeeklyBarChart({ data, height = 200 }: Props) {
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const { state, isActive } = useChartPressState<{ x: string; y: { rate: number } }>({
    x: '',
    y: { rate: 0 },
  });

  if (data.length === 0) {
    return (
      <View style={[styles.empty, { height }]}>
        <ThemedText style={styles.emptyText}>記録がありません</ThemedText>
      </View>
    );
  }

  const chartData = data.map((d) => ({
    week: d.week,
    rate: Math.round(d.rate * 100),
  }));

  return (
    <View style={[styles.container, { height }]}>
      {isActive && (
        <ThemedText style={styles.tooltip}>
          {state.x.value.value} : {state.y.rate.value.value.toFixed(0)}%
        </ThemedText>
      )}
      <CartesianChart
        data={chartData}
        xKey="week"
        yKeys={['rate']}
        domainPadding={{ top: 20, bottom: 10, left: 20, right: 20 }}
        axisOptions={{
          tickCount: { x: data.length, y: 5 },
          labelColor: textColor,
          lineColor: textColor + '33',
        }}
        chartPressState={state}
      >
        {({ points, chartBounds }) => (
          <Bar
            points={points.rate}
            chartBounds={chartBounds}
            color={tintColor}
            roundedCorners={{ topLeft: 4, topRight: 4 }}
          />
        )}
      </CartesianChart>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  empty: { alignItems: 'center', justifyContent: 'center' },
  emptyText: { opacity: 0.4 },
  tooltip: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
});
