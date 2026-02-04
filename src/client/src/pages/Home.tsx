import { useSocket } from '../context/SocketContext';

export default function Home() {
  const { connected, user } = useSocket();
  const gamesAdminUrl = import.meta.env.VITE_GAMES_ADMIN_URL || 'https://admin.mysys.shop';
  const gameCode = import.meta.env.VITE_GAME_CODE || 'GLADIATOR';

  const handleLogin = () => {
    // Redirecionar para o portal de login
    const returnUrl = encodeURIComponent(window.location.origin);
    window.location.href = `${gamesAdminUrl}/auth/game/${gameCode}?returnUrl=${returnUrl}`;
  };

  return (
    <div className="home">
      <h1>Arena Gladiator</h1>

      <div className="status">
        Status: {connected ? '🟢 Conectado' : '🔴 Desconectado'}
      </div>

      {!user ? (
        <div className="login-section">
          <p>Faca login para jogar</p>
          <button onClick={handleLogin} className="btn btn-primary">
            Entrar com Google
          </button>
        </div>
      ) : (
        <div className="user-section">
          <p>Ola, {user.display_name}!</p>
          {user.avatar_url && (
            <img src={user.avatar_url} alt="Avatar" className="avatar" />
          )}
          <button className="btn btn-primary">Jogar</button>
        </div>
      )}
    </div>
  );
}
