import EVENTS from "./events.js";

const countClients = (io) => io.of('/').sockets.size;

export function registerChatHandlers(io, socket) {
    io.emit(EVENTS.CLIENTS_COUNT, countClients(io));

    // Mensaje de nuevo cliente conectado
    socket.broadcast.emit(EVENTS.CHAT_MESSAGE_SERVER, {
        name: 'INFO',
        message: '🥳 Se ha conectado un nuevo cliente'
    });

    socket.on(EVENTS.DISCONNECT, () => {
        socket.broadcast.emit(EVENTS.CHAT_MESSAGE_SERVER, {
            name: 'INFO',
            message: 'Se ha desconectado un cliente'
        });
        io.emit(EVENTS.CLIENTS_COUNT, countClients(io));
    });

    socket.on(EVENTS.CHAT_MESSAGE, (data) => {
        // Validar el objeto que llega desde Angular (data)
        // GUARDAR mensaje en la base de datos
        io.emit(EVENTS.CHAT_MESSAGE_SERVER, {
            name: data.name,
            message: data.message,
            socketId: socket.id
        });
    });
}