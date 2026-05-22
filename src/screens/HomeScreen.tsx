import React from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { HomeScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleNewGame = () => {
    navigation.navigate('Game');
  };

  const handleHistory = () => {
    Alert.alert(
      'Histórico',
      'O histórico de partidas estará disponível em breve.',
      [{ text: 'OK', style: 'default' }],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoTeamA}>A</Text>
            <Text style={styles.logoVs}>×</Text>
            <Text style={styles.logoTeamB}>B</Text>
          </View>
          <Text style={styles.title}>Marca Tento</Text>
          <Text style={styles.subtitle}>
            O placar de truco rápido para sua mesa
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={handleNewGame}
            accessibilityRole="button"
            accessibilityLabel="Iniciar nova partida"
            style={({ pressed }) => [
              styles.primaryButton,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={styles.primaryButtonText}>Nova Partida</Text>
            <Text style={styles.primaryButtonHint}>Vencedor com 12 tentos</Text>
          </Pressable>

          <Pressable
            onPress={handleHistory}
            accessibilityRole="button"
            accessibilityLabel="Abrir histórico de partidas"
            style={({ pressed }) => [
              styles.secondaryButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={styles.secondaryButtonText}>Histórico</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            +1 Tento · +3 Truco · +6 Seis · +9 Nove · +12 Doze
          </Text>
          <Text style={styles.footerHint}>
            Mão de ferro bloqueia truco aos 10/11
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    marginTop: 32,
    gap: 12,
  },
  logoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  logoTeamA: {
    color: colors.teamA.accent,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logoVs: {
    color: colors.textMuted,
    fontSize: 18,
    fontWeight: '700',
  },
  logoTeamB: {
    color: colors.teamB.accent,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 22,
  },
  actions: {
    gap: 14,
  },
  primaryButton: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 22,
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  primaryButtonText: {
    color: '#1F2937',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  primaryButtonHint: {
    color: '#1F2937',
    fontSize: 12,
    fontWeight: '700',
    opacity: 0.7,
    marginTop: 4,
    letterSpacing: 0.8,
  },
  secondaryButton: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  secondaryButtonText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  footer: {
    alignItems: 'center',
    gap: 6,
    paddingBottom: 8,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  footerHint: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
