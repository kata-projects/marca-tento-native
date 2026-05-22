import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { colors } from '../theme/colors';
import { MAX_SCORE } from '../types/game';

interface ScoreDisplayProps {
  score: number;
  teamColor: string;
  accentColor: string;
  ironHand?: boolean;
  style?: ViewStyle;
}

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  teamColor,
  accentColor,
  ironHand = false,
  style,
}) => {
  const progress = useRef(new Animated.Value(score / MAX_SCORE)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: Math.min(score / MAX_SCORE, 1),
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1.18,
        duration: 140,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(pulse, {
        toValue: 1,
        duration: 220,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [score, progress, pulse]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, style]}>
      <Animated.Text
        style={[
          styles.score,
          { color: colors.textPrimary, transform: [{ scale: pulse }] },
        ]}
        accessibilityRole="text"
        accessibilityLabel={`Pontuação ${score} de ${MAX_SCORE}`}
      >
        {score}
      </Animated.Text>
      <Text style={styles.totalLabel}>/ {MAX_SCORE}</Text>

      <View style={[styles.progressTrack, { backgroundColor: `${teamColor}33` }]}>
        <Animated.View
          style={[
            styles.progressFill,
            { backgroundColor: accentColor, width: progressWidth },
          ]}
        />
      </View>

      {ironHand ? (
        <View style={[styles.ironHandPill, { borderColor: colors.accent }]}>
          <Text style={styles.ironHandText}>MÃO DE FERRO</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    width: '100%',
  },
  score: {
    fontSize: 96,
    fontWeight: '800',
    lineHeight: 104,
    letterSpacing: -2,
  },
  totalLabel: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginTop: -4,
    marginBottom: 12,
    letterSpacing: 1,
  },
  progressTrack: {
    width: '85%',
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  ironHandPill: {
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: 'rgba(250, 204, 21, 0.12)',
  },
  ironHandText: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
});
