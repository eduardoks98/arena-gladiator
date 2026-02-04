/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_GAME_CODE: string;
  readonly VITE_GAMES_ADMIN_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
