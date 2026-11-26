import http from 'node:http';
import { Server } from 'socket.io';

import EVENTS from './socket/events.js';
import { registerChatHandlers } from './socket/chat.handlers.js';

const server = http.createServer((req, res) => res.end('Funciona OK!'));

// Servidor WS
const io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || 'http://localhost:4200' }
});

io.on(EVENTS.CONNECTION, (socket) => registerChatHandlers(io, socket));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));