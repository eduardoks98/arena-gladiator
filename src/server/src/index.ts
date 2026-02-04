import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { registerAuthHandler } from './socket/auth.handler';
import { registerGameHandler } from './socket/game.handler';
import { registerRoomHandler } from './socket/room.handler';

// Prisma
export const prisma = new PrismaClient();

// Express
const app = express();
const httpServer = createServer(app);

// Socket.IO
export const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', game: process.env.GAME_CODE });
});

// Socket handlers
io.on('connection', (socket) => {
  registerAuthHandler(socket);
  registerGameHandler(socket);
  registerRoomHandler(socket);
});

// Start server
const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Game: ${process.env.GAME_CODE || 'GLADIATOR'}`);
});
