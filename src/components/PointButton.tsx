import React, { useMemo } from 'react';
import {
  AccessibilityRole,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { POINT_LABELS, PointValue } from '../types/game';
import { colors } from '../theme/colors';

interface PointButtonProps {
  value: PointValue;
  onPress: (value: PointValue) => void;
  disabled?: boolean;
  teamColor: string;
  style?: ViewStyle;
}

interface ValueStyleConfig {
  background: string;
  border: string;
  text: string;
  emphasis: boolean;
}

const buildValueStyle = (
  value: PointValue,
  teamColor: string,
): ValueStyleConfig => {
  switch (value) {
    case 1:
      return {
        background: 'rgba(255,255,255,0.08)',
        border: 'rgba(255,255,255,0.18)',
        text: colors.textPrimary,
        emphasis: false,
      };
    case 3:
      return {
        background: teamColor,
        border: teamColor,
        text: colors.textPrimary,
        emphasis: true,
      };
    case 6:
      return {
        background: '#7C3AED',
        border: '#A78BFA',
        text: colors.textPrimary,
        emphasis: true,
      };
    case 9:
      return {
        background: '#EA580C',
        border: '#FB923C',
        text: colors.textPrimary,
        emphasis: true,
      };
    case 12:
      return {
        background: colors.accent,
        border: colors.accent,
        text: '#1F2937',
        emphasis: true,
      };
    default:
      return {
        background: colors.surfaceElevated,
        border: colors.border,
        text: colors.textPrimary,
        emphasis: false,
      };
  }
};

export const PointButton: React.FC<PointButtonProps> = ({
  value,
  onPress,
  disabled = false,
  teamColor,
  style,
}) => {
  const config = useMemo(() => buildValueStyle(value, teamColor), [value, teamColor]);
  const label = POINT_LABELS[value];

  const accessibilityRole: AccessibilityRole = 'button';

  return (
    <Pressable
      onPress={() => onPress(value)}
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={`Adicionar ${value} ponto${value > 1 ? 's' : ''} (${label})`}
      accessibilityHint={disabled ? 'Indisponível neste momento' : undefined}
      accessibilityState={{ disabled }}
      hitSlop={6}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: config.background,
          borderColor: config.border,
          opacity: disabled ? 0.35 : pressed ? 0.78 : 1,
          transform: [{ scale: pressed && !disabled ? 0.97 : 1 }],
        },
        config.emphasis ? styles.emphasis : null,
        style,
      ]}
    >
      <View style={styles.row}>
        <Text style={[styles.valueText, { color: config.text }]}>+{value}</Text>
        <Text
          style={[
            styles.labelText,
            { color: config.text, opacity: 0.85 },
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emphasis: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  row: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  labelText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },
});
