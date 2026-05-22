export type TeamId = 'teamA' | 'teamB';

export type PointValue = 1 | 3 | 6 | 9 | 12;

export interface Team {
  id: TeamId;
  name: string;
  score: number;
  color: string;
  accentColor: string;
}

export interface GameState {
  teams: Record<TeamId, Team>;
  winner: TeamId | null;
  ironHand: boolean;
  ironHandTeams: TeamId[];
}

export const MAX_SCORE = 12;

export const POINT_VALUES: readonly PointValue[] = [1, 3, 6, 9, 12] as const;

export const POINT_LABELS: Record<PointValue, string> = {
  1: 'Tento',
  3: 'Truco',
  6: 'Seis',
  9: 'Nove',
  12: 'Doze',
};
