import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { ProgressBar, Text, useTheme } from 'react-native-paper';

interface StatBarProps {
  statName: string;
  typeColor: string;
  statValue: number;
  maxValue: number;
}

const StatBar = ({ statName, statValue, maxValue,typeColor }:StatBarProps) => {
  // Calculate the progress value (between 0 and 1)
  const progress = statValue / maxValue;
  const theme = useTheme();

  // Determine color based on value, e.g., green for high, red for low
  // const barColor = progress >= 0.5 ? theme.colors.error :typeColor;
  const barColor = typeColor;

  return (
    <View style={styles.container}>
      {/* Stat Name and Value */}
      <View style={styles.textContainer}>
        <Text style={styles.statName}>{statName}</Text>
        <Text style={styles.statValue}>{statValue} / {maxValue}</Text>
      </View>

      {/* Progress Bar */}
      <ProgressBar
        progress={progress}
        color={barColor}
        style={styles.progressBar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    paddingHorizontal: 2,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  statName: {
    fontSize:9,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize:10
    // You can add styles for the value here if needed
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    // You can also change the background color of the unfilled part
    // backgroundColor: theme.colors.surfaceDisabled, 
  },
});

export default StatBar;
