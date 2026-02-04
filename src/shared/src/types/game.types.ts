// ==========================================
// GAME TYPES - ARENA GLADIATOR
// ==========================================

export interface Player {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  isReady: boolean;
  isHost: boolean;
}

export interface Room {
  code: string;
  status: 'WAITING' | 'PLAYING' | 'FINISHED';
  players: Player[];
  maxPlayers: number;
  hostId: string;
}

export interface GameState {
  roomCode: string;
  status: 'WAITING' | 'PLAYING' | 'FINISHED';
  players: Player[];
  // TODO: Adicionar campos especificos do jogo
}
