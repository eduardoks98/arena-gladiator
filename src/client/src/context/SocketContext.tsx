import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';

interface SocketContextType {
  socket: Socket | null;
  connected: boolean;
  user: User | null;
}

interface User {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  connected: false,
  user: null,
});

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Pegar token do URL (vindo do games-admin)
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token') || localStorage.getItem('auth_token');

    if (token) {
      localStorage.setItem('auth_token', token);
      // Limpar token do URL
      if (params.get('token')) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    }

    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:3001', {
      auth: { token },
    });

    newSocket.on('connect', () => {
      setConnected(true);
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      setConnected(false);
      console.log('Disconnected from server');
    });

    newSocket.on('auth:success', (userData: User) => {
      setUser(userData);
    });

    newSocket.on('auth:error', (error: { message: string }) => {
      console.error('Auth error:', error.message);
      localStorage.removeItem('auth_token');
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, connected, user }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
