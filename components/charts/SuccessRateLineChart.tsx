import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CartesianChart, Line, useChartPressState } from 'victory-native';
import { Circle } from '@shopify/react-native-skia';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface DataPoint {
  date: string;
  rate: number;
  total: number;
}

interface Props {
  data: DataPoint[];
  height?: number;
}

export default function SuccessRateLineChart({ data, height = 200 }: Props) {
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

  // rate を 0-100 の % に変換
  const chartData = data.map((d) => ({
    date: d.date.slice(5), // MM-DD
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
        xKey="date"
        yKeys={['rate']}
        domainPadding={{ top: 20, bottom: 10, left: 10, right: 10 }}
        axisOptions={{
          tickCount: { x: Math.min(data.length, 7), y: 5 },
          labelColor: textColor,
          lineColor: textColor + '33',
        }}
        chartPressState={state}
      >
        {({ points }) => (
          <>
            <Line
              points={points.rate}
              color={tintColor}
              strokeWidth={2}
              curveType="natural"
            />
            {isActive && (
              <Circle
                cx={state.x.position}
                cy={state.y.rate.position}
                r={6}
                color={tintColor}
              />
            )}
          </>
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
