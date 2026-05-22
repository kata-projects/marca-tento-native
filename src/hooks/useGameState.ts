import { useCallback, useMemo, useState } from 'react';
import {
  GameState,
  MAX_SCORE,
  PointValue,
  Team,
  TeamId,
} from '../types/game';
import { colors } from '../theme/colors';

const buildInitialTeams = (): Record<TeamId, Team> => ({
  teamA: {
    id: 'teamA',
    name: 'Nós',
    score: 0,
    color: colors.teamA.primary,
    accentColor: colors.teamA.accent,
  },
  teamB: {
    id: 'teamB',
    name: 'Eles',
    score: 0,
    color: colors.teamB.primary,
    accentColor: colors.teamB.accent,
  },
});

const detectWinner = (teams: Record<TeamId, Team>): TeamId | null => {
  if (teams.teamA.score >= MAX_SCORE) return 'teamA';
  if (teams.teamB.score >= MAX_SCORE) return 'teamB';
  return null;
};

const detectIronHandTeams = (teams: Record<TeamId, Team>): TeamId[] => {
  const result: TeamId[] = [];
  if (teams.teamA.score === 10 || teams.teamA.score === 11) result.push('teamA');
  if (teams.teamB.score === 10 || teams.teamB.score === 11) result.push('teamB');
  return result;
};

const clampScore = (value: number): number => {
  if (value < 0) return 0;
  if (value > MAX_SCORE) return MAX_SCORE;
  return value;
};

export interface UseGameStateResult {
  state: GameState;
  addPoints: (teamId: TeamId, value: PointValue) => void;
  resetGame: () => void;
  renameTeam: (teamId: TeamId, name: string) => void;
  isPointValueDisabled: (value: PointValue) => boolean;
}

export const useGameState = (): UseGameStateResult => {
  const [teams, setTeams] = useState<Record<TeamId, Team>>(buildInitialTeams);

  const winner = useMemo(() => detectWinner(teams), [teams]);
  const ironHandTeams = useMemo(() => detectIronHandTeams(teams), [teams]);
  const ironHand = ironHandTeams.length > 0;

  const state: GameState = useMemo(
    () => ({ teams, winner, ironHand, ironHandTeams }),
    [teams, winner, ironHand, ironHandTeams],
  );

  const addPoints = useCallback(
    (teamId: TeamId, value: PointValue) => {
      setTeams((prev) => {
        if (detectWinner(prev) !== null) return prev;

        const currentIronHand = detectIronHandTeams(prev).length > 0;
        if (currentIronHand && value !== 1) return prev;

        const target = prev[teamId];
        const nextScore = clampScore(target.score + value);
        if (nextScore === target.score) return prev;

        return {
          ...prev,
          [teamId]: { ...target, score: nextScore },
        };
      });
    },
    [],
  );

  const resetGame = useCallback(() => {
    setTeams(buildInitialTeams());
  }, []);

  const renameTeam = useCallback((teamId: TeamId, name: string) => {
    setTeams((prev) => ({
      ...prev,
      [teamId]: { ...prev[teamId], name: name.trim() || prev[teamId].name },
    }));
  }, []);

  const isPointValueDisabled = useCallback(
    (value: PointValue): boolean => {
      if (winner !== null) return true;
      if (ironHand && value !== 1) return true;
      return false;
    },
    [winner, ironHand],
  );

  return { state, addPoints, resetGame, renameTeam, isPointValueDisabled };
};
