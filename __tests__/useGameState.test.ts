import { renderHook, act } from '@testing-library/react-hooks';
import { useGameState } from '../src/hooks/useGameState';

jest.mock('../src/theme/colors', () => ({
  colors: {
    teamA: { primary: '#1E3A8A', accent: '#3B82F6' },
    teamB: { primary: '#7F1D1D', accent: '#EF4444' },
  },
}));

describe('useGameState', () => {
  describe('estado inicial', () => {
    it('deve iniciar com pontuação zerada (0x0)', () => {
      const { result } = renderHook(() => useGameState());

      expect(result.current.state.teams.teamA.score).toBe(0);
      expect(result.current.state.teams.teamB.score).toBe(0);
      expect(result.current.state.winner).toBeNull();
      expect(result.current.state.ironHand).toBe(false);
      expect(result.current.state.ironHandTeams).toHaveLength(0);
    });
  });

  describe('addPoints', () => {
    it('deve incrementar pontos corretamente para team A', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 3); });

      expect(result.current.state.teams.teamA.score).toBe(3);
      expect(result.current.state.teams.teamB.score).toBe(0);
    });

    it('deve incrementar pontos corretamente para team B', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamB', 6); });

      expect(result.current.state.teams.teamB.score).toBe(6);
      expect(result.current.state.teams.teamA.score).toBe(0);
    });

    it('deve aceitar ponto de valor 1 (Tento)', () => {
      const { result } = renderHook(() => useGameState());
      act(() => { result.current.addPoints('teamA', 1); });
      expect(result.current.state.teams.teamA.score).toBe(1);
    });

    it('deve aceitar ponto de valor 3 (Truco)', () => {
      const { result } = renderHook(() => useGameState());
      act(() => { result.current.addPoints('teamA', 3); });
      expect(result.current.state.teams.teamA.score).toBe(3);
    });

    it('deve aceitar ponto de valor 6 (Seis)', () => {
      const { result } = renderHook(() => useGameState());
      act(() => { result.current.addPoints('teamA', 6); });
      expect(result.current.state.teams.teamA.score).toBe(6);
    });

    it('deve aceitar ponto de valor 9 (Nove)', () => {
      const { result } = renderHook(() => useGameState());
      act(() => { result.current.addPoints('teamA', 9); });
      expect(result.current.state.teams.teamA.score).toBe(9);
    });

    it('deve aceitar ponto de valor 12 (Doze)', () => {
      const { result } = renderHook(() => useGameState());
      act(() => { result.current.addPoints('teamA', 12); });
      expect(result.current.state.teams.teamA.score).toBe(12);
    });

    it('não deve ultrapassar 12 pontos (clamp em MAX_SCORE)', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      // 9 + 6 = 15 → clampado para 12
      act(() => { result.current.addPoints('teamA', 6); });

      expect(result.current.state.teams.teamA.score).toBe(12);
    });

    it('não deve adicionar pontos após o jogo terminar', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 12); });
      act(() => { result.current.addPoints('teamB', 3); });

      expect(result.current.state.teams.teamB.score).toBe(0);
    });

    it('deve acumular múltiplas adições', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 1); });
      act(() => { result.current.addPoints('teamA', 3); });
      act(() => { result.current.addPoints('teamA', 1); });

      expect(result.current.state.teams.teamA.score).toBe(5);
    });
  });

  describe('vencedor', () => {
    it('deve detectar vencedor quando team A atinge 12 pontos', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 3); });

      expect(result.current.state.winner).toBe('teamA');
    });

    it('deve detectar vencedor quando team B atinge 12 pontos', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamB', 6); });
      act(() => { result.current.addPoints('teamB', 6); });

      expect(result.current.state.winner).toBe('teamB');
    });

    it('não deve ter vencedor antes de atingir 12 (score = 11)', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); });
      act(() => { result.current.addPoints('teamA', 1); });

      expect(result.current.state.teams.teamA.score).toBe(11);
      expect(result.current.state.winner).toBeNull();
    });

    it('não deve ter vencedor no estado inicial', () => {
      const { result } = renderHook(() => useGameState());
      expect(result.current.state.winner).toBeNull();
    });
  });

  describe('mão de ferro', () => {
    it('deve ativar quando score = 10', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); });

      expect(result.current.state.teams.teamA.score).toBe(10);
      expect(result.current.state.ironHand).toBe(true);
      expect(result.current.state.ironHandTeams).toContain('teamA');
    });

    it('deve ativar quando score = 11', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamB', 9); });
      act(() => { result.current.addPoints('teamB', 1); });
      act(() => { result.current.addPoints('teamB', 1); });

      expect(result.current.state.teams.teamB.score).toBe(11);
      expect(result.current.state.ironHand).toBe(true);
      expect(result.current.state.ironHandTeams).toContain('teamB');
    });

    it('deve incluir ambos os times em ironHandTeams quando ambos têm 10+', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); });
      act(() => { result.current.addPoints('teamB', 9); });
      act(() => { result.current.addPoints('teamB', 1); });

      expect(result.current.state.ironHand).toBe(true);
      expect(result.current.state.ironHandTeams).toEqual(
        expect.arrayContaining(['teamA', 'teamB']),
      );
    });

    it('deve bloquear pontos > 1 durante mão de ferro', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); }); // teamA = 10, ativa mão de ferro

      act(() => { result.current.addPoints('teamB', 3); }); // deve ser bloqueado

      expect(result.current.state.teams.teamB.score).toBe(0);
    });

    it('deve permitir +1 durante mão de ferro', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); }); // teamA = 10

      act(() => { result.current.addPoints('teamB', 1); }); // permitido

      expect(result.current.state.teams.teamB.score).toBe(1);
    });

    it('não deve ativar com score < 10', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });

      expect(result.current.state.ironHand).toBe(false);
      expect(result.current.state.ironHandTeams).toHaveLength(0);
    });

    it('deve desativar após resetGame', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); });
      expect(result.current.state.ironHand).toBe(true);

      act(() => { result.current.resetGame(); });

      expect(result.current.state.ironHand).toBe(false);
      expect(result.current.state.ironHandTeams).toHaveLength(0);
    });
  });

  describe('resetGame', () => {
    it('deve retornar ao estado inicial (0x0, sem vencedor, sem mão de ferro)', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 6); });
      act(() => { result.current.addPoints('teamB', 9); });
      act(() => { result.current.resetGame(); });

      expect(result.current.state.teams.teamA.score).toBe(0);
      expect(result.current.state.teams.teamB.score).toBe(0);
      expect(result.current.state.winner).toBeNull();
      expect(result.current.state.ironHand).toBe(false);
    });

    it('deve resetar após vencedor detectado', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 12); });
      expect(result.current.state.winner).toBe('teamA');

      act(() => { result.current.resetGame(); });

      expect(result.current.state.teams.teamA.score).toBe(0);
      expect(result.current.state.winner).toBeNull();
    });

    it('deve permitir adicionar pontos normalmente após reset', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 12); }); // game over
      act(() => { result.current.resetGame(); });
      act(() => { result.current.addPoints('teamB', 6); }); // deve funcionar

      expect(result.current.state.teams.teamB.score).toBe(6);
    });
  });

  describe('isPointValueDisabled', () => {
    it('não deve desativar nenhum ponto no estado inicial', () => {
      const { result } = renderHook(() => useGameState());

      expect(result.current.isPointValueDisabled(1)).toBe(false);
      expect(result.current.isPointValueDisabled(3)).toBe(false);
      expect(result.current.isPointValueDisabled(6)).toBe(false);
      expect(result.current.isPointValueDisabled(9)).toBe(false);
      expect(result.current.isPointValueDisabled(12)).toBe(false);
    });

    it('deve desativar 3/6/9/12 durante mão de ferro, mantendo 1 habilitado', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 9); });
      act(() => { result.current.addPoints('teamA', 1); }); // teamA = 10

      expect(result.current.isPointValueDisabled(1)).toBe(false);
      expect(result.current.isPointValueDisabled(3)).toBe(true);
      expect(result.current.isPointValueDisabled(6)).toBe(true);
      expect(result.current.isPointValueDisabled(9)).toBe(true);
      expect(result.current.isPointValueDisabled(12)).toBe(true);
    });

    it('deve desativar todos os pontos após vencedor detectado', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 12); });

      expect(result.current.isPointValueDisabled(1)).toBe(true);
      expect(result.current.isPointValueDisabled(3)).toBe(true);
      expect(result.current.isPointValueDisabled(6)).toBe(true);
      expect(result.current.isPointValueDisabled(9)).toBe(true);
      expect(result.current.isPointValueDisabled(12)).toBe(true);
    });

    it('deve reabilitar todos após resetGame', () => {
      const { result } = renderHook(() => useGameState());

      act(() => { result.current.addPoints('teamA', 12); });
      act(() => { result.current.resetGame(); });

      expect(result.current.isPointValueDisabled(1)).toBe(false);
      expect(result.current.isPointValueDisabled(3)).toBe(false);
      expect(result.current.isPointValueDisabled(12)).toBe(false);
    });
  });
});
