import { useParams } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';

export default function Game() {
  const { roomCode } = useParams();
  const { socket, connected, user } = useSocket();

  return (
    <div className="game">
      <header>
        <span>Sala: {roomCode}</span>
        <span>Status: {connected ? '🟢' : '🔴'}</span>
        {user && <span>{user.display_name}</span>}
      </header>

      <main>
        <h2>Arena Gladiator</h2>
        <p>Implemente seu jogo aqui!</p>
        {/* Seu jogo vai aqui */}
      </main>
    </div>
  );
}
