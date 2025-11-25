import User from '../models/User.js';
import Message from '../models/Message.js';

// Usuarios conectados: socketId -> { userId, username, nombre, avatar }
let onlineUsers = new Map();

export const initializeSocket = (io) => {
    io.on("connection", (socket) => {
        console.log(`Usuario conectado: ${socket.id}`);

        // Usuario se une al chat
        socket.on("user:join", async (userData) => {
            console.log(`${userData.username} se unió al chat`);

            try {
                // Buscar información completa del usuario en la base de datos
                const fullUser = await User.findById(userData.userId).select('-password');
                
                if (fullUser) {
                    // y eliminarlo antes de añadir el nuevo
                    for (const [socketId, user] of onlineUsers.entries()) {
                        if (user.userId === fullUser._id.toString()) {
                            onlineUsers.delete(socketId);
                            console.log(`Socket anterior ${socketId} eliminado para ${userData.username}`);
                        }
                    }

                    // Añadir el usuario con el nuevo socketId
                    onlineUsers.set(socket.id, {
                        userId: fullUser._id.toString(),
                        username: userData.username,
                        nombre: fullUser.nombre,
                        email: fullUser.email,
                        avatar: fullUser.avatar
                    });

                    // Enviar lista de usuarios en línea a todos
                    io.emit("users:online", Array.from(onlineUsers.values()));
                } else {
                    console.error(`Usuario con ID ${userData.userId} no encontrado`);
                }
            } catch (error) {
                console.error('Error al obtener información del usuario:', error);
            }
        });
        // Usuario se desconecta
        socket.on("disconnect", () => {
            const userData = onlineUsers.get(socket.id);

            if (userData) {
                console.log(`${userData.username} salió del chat`);
                onlineUsers.delete(socket.id);

                // Actualizar lista de usuarios en línea
                io.emit("users:online", Array.from(onlineUsers.values()));
            }
        });
    });
};

/**
 * Obtiene el socket ID de un usuario por su userId
 */
export const getUserSocketId = (userId) => {
    const users = Array.from(onlineUsers.entries());
    const userEntry = users.find(([_, userData]) => userData.userId === userId);
    return userEntry ? userEntry[0] : null;
};

/**
 * Obtiene todos los usuarios en línea
 */
export const getOnlineUsers = () => {
    return Array.from(onlineUsers.values());
};