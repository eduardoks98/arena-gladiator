import { Socket } from 'socket.io';

export function registerRoomHandler(socket: Socket) {
  socket.on('room:create', (data, callback) => {
    // TODO: Implementar criacao de sala
    callback({ success: false, error: 'Not implemented' });
  });

  socket.on('room:join', (data, callback) => {
    // TODO: Implementar entrada em sala
    callback({ success: false, error: 'Not implemented' });
  });

  socket.on('room:leave', (data, callback) => {
    // TODO: Implementar saida de sala
    callback({ success: false, error: 'Not implemented' });
  });
}
