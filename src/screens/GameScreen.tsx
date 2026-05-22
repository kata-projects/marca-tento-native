import React, { useCallback } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GameScreenProps } from '../navigation/types';
import { TeamPanel } from '../components/TeamPanel';
import { WinnerBanner } from '../components/WinnerBanner';
import { useGameState } from '../hooks/useGameState';
import { PointValue, TeamId } from '../types/game';
import { colors } from '../theme/colors';

export const GameScreen: React.FC<GameScreenProps> = ({ navigation }) => {
  const { state, addPoints, resetGame, renameTeam } = useGameState();
  const { width } = useWindowDimensions();
  const isWide = width >= 720;

  const handleAdd = useCallback(
    (teamId: TeamId) => (value: PointValue) => addPoints(teamId, value),
    [addPoints],
  );

  const handleRename = useCallback(
    (teamId: TeamId) => (name: string) => renameTeam(teamId, name),
    [renameTeam],
  );

  const confirmReset = useCallback(() => {
    if (state.teams.teamA.score === 0 && state.teams.teamB.score === 0) {
      resetGame();
      return;
    }
    Alert.alert(
      'Reiniciar partida',
      'Tem certeza que deseja zerar o placar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Reiniciar', style: 'destructive', onPress: resetGame },
      ],
    );
  }, [resetGame, state.teams]);

  const winnerTeam = state.winner ? state.teams[state.winner] : null;
  const gameLocked = state.winner !== null;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Voltar para o início"
            style={({ pressed }) => [
              styles.topBarButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={styles.topBarButtonText}>‹  Início</Text>
          </Pressable>

          <View style={styles.statusPill}>
            {state.ironHand ? (
              <Text style={styles.statusPillText}>MÃO DE FERRO</Text>
            ) : (
              <Text style={styles.statusPillNeutral}>EM JOGO</Text>
            )}
          </View>

          <Pressable
            onPress={confirmReset}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Reiniciar partida"
            style={({ pressed }) => [
              styles.topBarButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={[styles.topBarButtonText, styles.resetText]}>Reiniciar</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.panels, isWide ? styles.panelsWide : styles.panelsTall]}>
            <TeamPanel
              team={state.teams.teamA}
              ironHand={state.ironHand}
              isIronHandTeam={state.ironHandTeams.includes('teamA')}
              isDisabled={gameLocked}
              onAddPoints={handleAdd('teamA')}
              onRename={handleRename('teamA')}
              style={isWide ? styles.panelHalf : undefined}
            />

            <View style={isWide ? styles.dividerWide : styles.dividerTall}>
              <Text style={styles.vsLabel}>VS</Text>
            </View>

            <TeamPanel
              team={state.teams.teamB}
              ironHand={state.ironHand}
              isIronHandTeam={state.ironHandTeams.includes('teamB')}
              isDisabled={gameLocked}
              onAddPoints={handleAdd('teamB')}
              onRename={handleRename('teamB')}
              style={isWide ? styles.panelHalf : undefined}
            />
          </View>

          <View style={styles.legend}>
            <Text style={styles.legendTitle}>Como pontuar</Text>
            <Text style={styles.legendItem}>
              <Text style={styles.legendStrong}>+1</Text> Tento simples
            </Text>
            <Text style={styles.legendItem}>
              <Text style={styles.legendStrong}>+3</Text> Truco aceito
            </Text>
            <Text style={styles.legendItem}>
              <Text style={styles.legendStrong}>+6 / +9 / +12</Text> Retruco, Vale-quatro e
              Vale-doze
            </Text>
            <Text style={styles.legendNote}>
              Quando um time atinge 10 ou 11 tentos a partida entra em{' '}
              <Text style={styles.legendStrong}>mão de ferro</Text> — só é permitido marcar
              +1.
            </Text>
          </View>
        </ScrollView>
      </View>

      <WinnerBanner
        team={winnerTeam}
        onPlayAgain={resetGame}
        onDismiss={() => undefined}
      />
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
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  topBarButton: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  topBarButtonText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  resetText: {
    color: colors.danger,
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusPillText: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  statusPillNeutral: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  panels: {
    gap: 12,
  },
  panelsTall: {
    flexDirection: 'column',
  },
  panelsWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  panelHalf: {
    flex: 1,
  },
  dividerTall: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  dividerWide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  vsLabel: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
  },
  legend: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  legendTitle: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  legendItem: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  legendStrong: {
    color: colors.textPrimary,
    fontWeight: '800',
  },
  legendNote: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
  },
});
