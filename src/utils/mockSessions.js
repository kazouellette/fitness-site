import { generatePlayers } from './mockPlayers';

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateSessions(count = 8, currentUser = null) {
  const allPlayers = generatePlayers(50); // Large pool to draw from
  const sessions = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < count; i++) {
    const seed = i * 234.567;

    // Generate date within next 30 days
    const sessionDate = new Date(today);
    sessionDate.setDate(today.getDate() + Math.floor(seededRandom(seed) * 30) + 1);

    // Random number of signups (5-20 players)
    const signupCount = Math.floor(seededRandom(seed + 1) * 16) + 5;
    const selectedPlayers = [];

    // Select random players for signup
    for (let p = 0; p < signupCount; p++) {
      const idx = Math.floor(seededRandom(seed + 2 + p) * allPlayers.length);
      const player = { ...allPlayers[idx] };
      selectedPlayers.push(player);
    }

    // Add current user to 2 test sessions
    let signedUpPlayers = selectedPlayers;
    if (currentUser && i < 2) {
      signedUpPlayers = [{ ...currentUser, isCurrentUser: true }, ...selectedPlayers];
    }

    sessions.push({
      id: `session-${i}`,
      date: sessionDate.toISOString().split('T')[0],
      time: { start: '19:00', end: '21:00' },
      location: 'UVic McKinnon Gym',
      signedUpPlayers,
      courts: [],
      status: 'upcoming',
    });
  }

  // Sort by date
  sessions.sort((a, b) => new Date(a.date) - new Date(b.date));

  return sessions;
}

export { generateSessions };
