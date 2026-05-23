const firstNames = [
  'Alex', 'Jordan', 'Casey', 'Morgan', 'Riley', 'Taylor', 'Quinn', 'Jamie',
  'Parker', 'Avery', 'Blake', 'Drew', 'Sage', 'Skyler', 'Phoenix', 'Reese',
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson',
];

const positions = ['Setter', 'Middle', 'Libero', 'Outside', 'Opposite'];

// Seeded random number generator for deterministic results
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generatePlayers(count = 15, currentUser = null) {
  const players = [];

  for (let i = 0; i < count; i++) {
    const seed = i * 123.456;

    // Determine skill distribution
    let skillFlags;
    const skillRand = seededRandom(seed);

    if (skillRand < 0.35) {
      // Beginners (35%)
      skillFlags = {
        canPass: true,
        canDig: seededRandom(seed + 1) > 0.4,
        canServe: seededRandom(seed + 2) > 0.3,
        canHit: seededRandom(seed + 3) > 0.5,
        canPancake: false,
        canSetterDump: false,
        canBlock: false,
        canJumpServe: false,
      };
    } else if (skillRand < 0.7) {
      // Intermediate (35%)
      skillFlags = {
        canPass: true,
        canDig: true,
        canServe: true,
        canHit: true,
        canPancake: seededRandom(seed + 4) > 0.5,
        canSetterDump: seededRandom(seed + 5) > 0.4,
        canBlock: seededRandom(seed + 6) > 0.3,
        canJumpServe: seededRandom(seed + 7) > 0.4,
      };
    } else {
      // Advanced (30%)
      skillFlags = {
        canPass: true,
        canDig: true,
        canServe: true,
        canHit: true,
        canPancake: true,
        canSetterDump: true,
        canBlock: seededRandom(seed + 8) > 0.2,
        canJumpServe: true,
      };
    }

    // Calculate skill level (1-10)
    const skillScore =
      (skillFlags.canPass ? 25 : 0) +
      (skillFlags.canDig ? 25 : 0) +
      (skillFlags.canServe ? 25 : 0) +
      (skillFlags.canHit ? 25 : 0) +
      (skillFlags.canPancake ? 10 : 0) +
      (skillFlags.canSetterDump ? 10 : 0) +
      (skillFlags.canBlock ? 10 : 0) +
      (skillFlags.canJumpServe ? 10 : 0);

    const skillLevel = Math.max(1, Math.min(10, Math.round((skillScore / 140) * 10)));

    // Assign positions based on skill
    let playerPositions = [];
    if (skillLevel >= 7) {
      const posCount = seededRandom(seed + 9) > 0.5 ? 2 : 1;
      const availablePos = [...positions];
      for (let p = 0; p < posCount; p++) {
        const idx = Math.floor(seededRandom(seed + 10 + p) * availablePos.length);
        playerPositions.push(availablePos[idx]);
        availablePos.splice(idx, 1);
      }
    } else if (skillLevel >= 4) {
      const idx = Math.floor(seededRandom(seed + 9) * positions.length);
      playerPositions = [positions[idx]];
    }

    const firstName = firstNames[Math.floor(seededRandom(seed + 11) * firstNames.length)];
    const lastName = lastNames[Math.floor(seededRandom(seed + 12) * lastNames.length)];

    players.push({
      id: `player-${i}`,
      name: `${firstName} ${lastName}`,
      ...skillFlags,
      skillLevel,
      positions: playerPositions,
      isCurrentUser: false,
    });
  }

  return players;
}

export { generatePlayers };
