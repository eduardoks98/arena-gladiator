// ==========================================
// GAME CONFIG - ARENA GLADIATOR
// ==========================================

export const GAME_CONFIG = {
  CODE: 'GLADIATOR',
  NAME: 'Arena Gladiator',
  MAX_PLAYERS: 8,
  MIN_PLAYERS: 2,
  TURN_TIMEOUT: 120, // segundos
  RECONNECT_GRACE_PERIOD: 60, // segundos
} as const;

export const TIERS = [
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Diamond',
  'Master',
  'Grandmaster',
] as const;

export type Tier = typeof TIERS[number];
