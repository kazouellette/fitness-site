function generateCourtsFromPlayers(players) {
  if (!players || players.length === 0) return { courts: [], waitingList: [] };

  const MIN_TEAM_SIZE = 6;
  const MAX_TEAM_SIZE = 8;
  const PLAYERS_PER_COURT = MIN_TEAM_SIZE * 2;

  // Sort players by skill level (descending) to distribute evenly
  const sortedPlayers = [...players].sort((a, b) => b.skillLevel - a.skillLevel);

  const courts = [];
  let courtIndex = 0;
  let playerIndex = 0;

  // Generate courts
  while (playerIndex + PLAYERS_PER_COURT <= sortedPlayers.length) {
    const courtPlayers = sortedPlayers.slice(
      playerIndex,
      playerIndex + PLAYERS_PER_COURT
    );
    playerIndex += PLAYERS_PER_COURT;

    const court = generateBalancedTeams(courtPlayers, courtIndex);
    courts.push(court);
    courtIndex++;
  }

  // Handle remaining players
  const remaining = sortedPlayers.slice(playerIndex);
  const waitingList = [];

  if (remaining.length >= PLAYERS_PER_COURT) {
    const court = generateBalancedTeams(remaining, courtIndex);
    courts.push(court);
  } else if (remaining.length >= MIN_TEAM_SIZE && courts.length > 0) {
    // Try to add to last court as subs
    const lastCourt = courts[courts.length - 1];
    const slotsAvailable =
      (MAX_TEAM_SIZE - lastCourt.team1.onCourt.length) +
      (MAX_TEAM_SIZE - lastCourt.team2.onCourt.length);

    if (slotsAvailable > 0) {
      const forTeam1 = remaining.slice(0, Math.min(2, remaining.length));
      const forTeam2 = remaining.slice(2);

      lastCourt.team1.subs.push(...forTeam1);
      lastCourt.team2.subs.push(...forTeam2);
    } else {
      waitingList.push(...remaining);
    }
  } else {
    waitingList.push(...remaining);
  }

  return { courts, waitingList };
}

function generateBalancedTeams(players, courtNumber) {
  const MIN_TEAM_SIZE = 6;
  const MAX_TEAM_SIZE = 8;

  // Determine on-court and subs
  let onCourtCount = Math.min(
    players.length,
    Math.max(MIN_TEAM_SIZE * 2, players.length - 2)
  );

  // Ensure even split for on-court players
  if (onCourtCount % 2 !== 0) {
    onCourtCount--;
  }

  const onCourtPlayers = players.slice(0, onCourtCount);
  const subPlayers = players.slice(onCourtCount);

  // Create balanced teams from on-court players
  const team1OnCourt = [];
  const team2OnCourt = [];

  let team1SkillSum = 0;
  let team2SkillSum = 0;

  for (let i = 0; i < onCourtPlayers.length; i++) {
    const player = onCourtPlayers[i];
    if (team1SkillSum <= team2SkillSum) {
      team1OnCourt.push(player);
      team1SkillSum += player.skillLevel;
    } else {
      team2OnCourt.push(player);
      team2SkillSum += player.skillLevel;
    }
  }

  // Distribute subs
  let team1Subs = [];
  let team2Subs = [];

  for (let i = 0; i < subPlayers.length; i++) {
    if (team1Subs.length < 2 && team1Subs.length <= team2Subs.length) {
      team1Subs.push(subPlayers[i]);
    } else {
      team2Subs.push(subPlayers[i]);
    }
  }

  // Determine game style
  const avgSkill = (team1SkillSum + team2SkillSum) / onCourtPlayers.length;
  let gameStyle = 'Basic Rotation';

  if (avgSkill >= 7 && hasBlockers(onCourtPlayers)) {
    gameStyle = '6-2 (2 Setters)';
  } else if (avgSkill >= 6) {
    gameStyle = '5-1 (1 Setter)';
  } else if (avgSkill >= 4) {
    gameStyle = 'Basic Rotation';
  }

  return {
    id: `court-${courtNumber}`,
    courtNumber: courtNumber + 1,
    team1: {
      onCourt: team1OnCourt,
      subs: team1Subs,
    },
    team2: {
      onCourt: team2OnCourt,
      subs: team2Subs,
    },
    gameStyle,
    status: 'active',
  };
}

function hasBlockers(players) {
  return players.filter((p) => p.canBlock).length >= 2;
}

export { generateCourtsFromPlayers, generateBalancedTeams };
