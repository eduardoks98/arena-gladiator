// ==========================================
// SOCKET EVENTS - ARENA GLADIATOR
// ==========================================

// Client -> Server
export interface ClientToServerEvents {
  'room:create': (data: { maxPlayers?: number }, callback: (response: RoomResponse) => void) => void;
  'room:join': (data: { roomCode: string }, callback: (response: RoomResponse) => void) => void;
  'room:leave': (data: {}, callback: (response: BaseResponse) => void) => void;
  'game:action': (data: { action: string; payload: unknown }, callback: (response: BaseResponse) => void) => void;
}

// Server -> Client
export interface ServerToClientEvents {
  'auth:success': (user: AuthUser) => void;
  'auth:error': (error: { message: string }) => void;
  'room:updated': (room: RoomData) => void;
  'room:playerJoined': (player: PlayerData) => void;
  'room:playerLeft': (data: { playerId: string }) => void;
  'game:started': (state: GameStateData) => void;
  'game:updated': (state: GameStateData) => void;
  'game:ended': (result: GameResult) => void;
}

// Data types
export interface BaseResponse {
  success: boolean;
  error?: string;
}

export interface RoomResponse extends BaseResponse {
  room?: RoomData;
}

export interface AuthUser {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string;
}

export interface PlayerData {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  isReady: boolean;
  isHost: boolean;
}

export interface RoomData {
  code: string;
  status: string;
  players: PlayerData[];
  maxPlayers: number;
  hostId: string;
}

export interface GameStateData {
  // TODO: Definir estado do jogo
}

export interface GameResult {
  winnerId?: string;
  // TODO: Definir resultado do jogo
}
