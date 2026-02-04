import { Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { prisma } from '../index';

interface JwtPayload {
  userId: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
}

export function registerAuthHandler(socket: Socket) {
  const token = socket.handshake.auth.token;

  if (!token) {
    socket.emit('auth:error', { message: 'Token nao fornecido' });
    return;
  }

  try {
    const secret = process.env.GAMES_ADMIN_JWT_SECRET;
    if (!secret) {
      throw new Error('JWT secret not configured');
    }

    const payload = jwt.verify(token, secret) as JwtPayload;

    // Buscar ou criar usuario
    findOrCreateUser(payload).then((user) => {
      // Salvar user no socket para uso posterior
      (socket as any).user = user;

      socket.emit('auth:success', {
        id: user.id,
        username: user.username,
        display_name: user.display_name,
        avatar_url: user.avatar_url,
      });

      console.log(`Player authenticated: ${user.display_name}`);
    });

  } catch (error) {
    console.error('Auth error:', error);
    socket.emit('auth:error', { message: 'Token invalido' });
  }
}

async function findOrCreateUser(payload: JwtPayload) {
  let user = await prisma.user.findUnique({
    where: { game_user_id: payload.userId },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        game_user_id: payload.userId,
        email: payload.email,
        username: payload.username,
        display_name: payload.displayName,
        avatar_url: payload.avatarUrl,
      },
    });
  }

  return user;
}
