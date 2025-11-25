import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuthContext } from './AuthContext';

const SOCKET_URL = 'http://localhost:3000';

const SocketContext = createContext();

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error('useSocket debe usarse dentro de SocketProvider');
    }
    return context;
};

export const SocketProvider = ({ children }) => {
    const { currentUser } = useAuthContext();
    const socketRef = useRef(null);
    const [isConnected, setIsConnected] = useState(false);
    const [onlineUsers, setOnlineUsers] = useState([]);

    // Conectar socket cuando hay usuario
    useEffect(() => {
        if (!currentUser) return;

        socketRef.current = io(SOCKET_URL);

        socketRef.current.on('connect', () => {
            console.log('Conectado al servidor');
            setIsConnected(true);

            socketRef.current.emit('user:join', {
                userId: currentUser.id,
                username: currentUser.username
            });
        });

        socketRef.current.on('disconnect', () => {
            console.log('Desconectado del servidor');
            setIsConnected(false);
        });

        socketRef.current.on('users:online', (users) => {
            setOnlineUsers(users);
        });

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [currentUser]);

    const value = {
        socket: socketRef.current,
        isConnected,
        onlineUsers,
    };

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
};
