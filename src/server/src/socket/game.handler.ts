import { Socket } from 'socket.io';

export function registerGameHandler(socket: Socket) {
  socket.on('game:action', (data, callback) => {
    // TODO: Implementar acoes do jogo
    callback({ success: false, error: 'Not implemented' });
  });

  socket.on('disconnect', () => {
    const user = (socket as any).user;
    if (user) {
      console.log(`Player disconnected: ${user.display_name}`);
    }
  });
}
