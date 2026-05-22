import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Team } from '../types/game';
import { colors } from '../theme/colors';

interface WinnerBannerProps {
  team: Team | null;
  onPlayAgain: () => void;
  onDismiss?: () => void;
}

export const WinnerBanner: React.FC<WinnerBannerProps> = ({
  team,
  onPlayAgain,
  onDismiss,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    if (team) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      opacity.setValue(0);
      scale.setValue(0.85);
    }
  }, [team, opacity, scale]);

  if (!team) return null;

  return (
    <Animated.View
      pointerEvents="auto"
      style={[styles.overlay, { opacity }]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onDismiss}
        accessibilityLabel="Fechar banner de vencedor"
      />
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: team.color,
            borderColor: team.accentColor,
            transform: [{ scale }],
          },
        ]}
      >
        <Text style={styles.kicker}>FIM DE PARTIDA</Text>
        <Text style={styles.title}>VENCEDOR</Text>
        <Text style={styles.teamName} numberOfLines={2}>
          {team.name}
        </Text>
        <View style={[styles.scorePill, { borderColor: team.accentColor }]}>
          <Text style={styles.scoreText}>{team.score} TENTOS</Text>
        </View>
        <Pressable
          onPress={onPlayAgain}
          style={({ pressed }) => [
            styles.cta,
            { backgroundColor: pressed ? team.accentColor : colors.textPrimary },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Iniciar nova partida"
        >
          <Text style={[styles.ctaText, { color: team.color }]}>
            Jogar novamente
          </Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2, 6, 23, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    borderWidth: 2,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  kicker: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },
  teamName: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 4,
  },
  scorePill: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  scoreText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  cta: {
    marginTop: 20,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    minWidth: 200,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});
