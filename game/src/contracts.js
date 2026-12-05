// Contracts: three Society commissions per evening. Each one ticks
// live as the player casts, and completing all three earns the
// Society Seal bonus. Contracts steer the player toward silent plays
// and long words without hiding any rule: the checklist is on screen
// the whole evening.

const POOL = [
  { id: "silent2", label: "Cast 2 silent-letter words", goal: 2, metric: (s) => s.silentCasts },
  { id: "silent3", label: "Cast 3 silent-letter words", goal: 3, metric: (s) => s.silentCasts },
  { id: "big30", label: "Score 30+ with one word", goal: 1, metric: (s) => (s.bestWord >= 30 ? 1 : 0) },
  { id: "big50", label: "Score 50+ with one word", goal: 1, metric: (s) => (s.bestWord >= 50 ? 1 : 0) },
  { id: "streak3", label: "Reach a 3-word streak", goal: 1, metric: (s) => (s.bestStreak >= 3 ? 1 : 0) },
  { id: "long7", label: "Cast a 7-letter word", goal: 1, metric: (s) => (s.longest >= 7 ? 1 : 0) },
  { id: "mute2", label: "Mute the rival twice", goal: 2, metric: (s) => s.mutes },
  { id: "echo2", label: "Catch the echo twice", goal: 2, metric: (s) => s.echoCatches ?? 0 },
  { id: "words8", label: "Cast 8 words", goal: 8, metric: (s) => s.casts },
  { id: "words10", label: "Cast 10 words", goal: 10, metric: (s) => s.casts },
  { id: "families2", label: "Find 2 silent families", goal: 2, metric: (s) => s.families.size },
  { id: "families3", label: "Find 3 silent families", goal: 3, metric: (s) => s.families.size },
];

const EVENING_CONTRACTS = [
  ["silent2", "streak3", "words8"],
  ["silent2", "echo2", "families2"],
  ["silent3", "long7", "mute2"],
  ["big50", "families3", "words10"],
  ["silent3", "big50", "echo2"],
  ["families3", "long7", "mute2"],
];

export function contractsForEvening(eveningIndex) {
  return EVENING_CONTRACTS[eveningIndex].map((id) => {
    const c = POOL.find((p) => p.id === id);
    return { ...c, done: false };
  });
}

export function refreshContracts(contracts, stats) {
  let newlyDone = [];
  for (const c of contracts) {
    const progress = Math.min(c.metric(stats), c.goal);
    c.progress = progress;
    if (!c.done && progress >= c.goal) {
      c.done = true;
      newlyDone.push(c);
    }
  }
  return newlyDone;
}

export function allDone(contracts) {
  return contracts.every((c) => c.done);
}
