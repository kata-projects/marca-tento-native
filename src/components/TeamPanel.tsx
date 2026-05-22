import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { ScoreDisplay } from './ScoreDisplay';
import { PointButton } from './PointButton';
import { POINT_VALUES, PointValue, Team } from '../types/game';
import { colors } from '../theme/colors';

interface TeamPanelProps {
  team: Team;
  ironHand: boolean;
  isIronHandTeam: boolean;
  isDisabled: boolean;
  onAddPoints: (value: PointValue) => void;
  onRename: (name: string) => void;
  style?: ViewStyle;
}

export const TeamPanel: React.FC<TeamPanelProps> = ({
  team,
  ironHand,
  isIronHandTeam,
  isDisabled,
  onAddPoints,
  onRename,
  style,
}) => {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(team.name);

  const commitName = () => {
    onRename(draftName);
    setEditing(false);
  };

  return (
    <View
      style={[
        styles.container,
        { borderColor: team.accentColor, backgroundColor: `${team.color}1A` },
        style,
      ]}
    >
      <View style={[styles.header, { backgroundColor: team.color }]}>
        {editing ? (
          <TextInput
            value={draftName}
            onChangeText={setDraftName}
            onBlur={commitName}
            onSubmitEditing={commitName}
            autoFocus
            selectTextOnFocus
            maxLength={18}
            returnKeyType="done"
            placeholder="Nome do time"
            placeholderTextColor="rgba(255,255,255,0.6)"
            style={styles.headerInput}
            accessibilityLabel="Editar nome do time"
          />
        ) : (
          <Pressable
            onPress={() => {
              setDraftName(team.name);
              setEditing(true);
            }}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Time ${team.name}. Toque para renomear.`}
            style={styles.headerPressable}
          >
            <Text style={styles.headerText} numberOfLines={1}>
              {team.name}
            </Text>
            <Text style={styles.headerEditHint}>editar</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.body}>
        <ScoreDisplay
          score={team.score}
          teamColor={team.color}
          accentColor={team.accentColor}
          ironHand={isIronHandTeam}
        />

        <View style={styles.buttonsGrid}>
          {POINT_VALUES.map((value) => {
            const valueBlocked = isDisabled || (ironHand && value !== 1);
            return (
              <View key={value} style={styles.buttonCell}>
                <PointButton
                  value={value}
                  onPress={onAddPoints}
                  disabled={valueBlocked}
                  teamColor={team.accentColor}
                />
              </View>
            );
          })}
        </View>

        {ironHand ? (
          <Text style={styles.ironHandNotice}>
            Truco bloqueado · apenas +1 Tento liberado
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 2,
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  headerPressable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headerText: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  headerEditHint: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headerInput: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
    padding: 0,
  },
  body: {
    padding: 14,
    gap: 14,
  },
  buttonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
    marginTop: 4,
  },
  buttonCell: {
    width: '50%',
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  ironHandNotice: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.8,
    marginTop: 2,
  },
});
