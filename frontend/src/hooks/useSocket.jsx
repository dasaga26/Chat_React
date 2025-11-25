import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3000'; // Tu URL del backend

export const useSocket = (user) => {
    const socketRef = useRef(null);
    const [isConnected, setIsConnected] = useState(false);
    const [onlineUsers, setOnlineUsers] = useState([]);

    useEffect(() => {
        if (!user) return;

        socketRef.current = io(SOCKET_URL);

        socketRef.current.on('connect', () => {
            console.log('Conectado al servidor');
            setIsConnected(true);

            socketRef.current.emit('user:join', {
                userId: user.id,
                username: user.username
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
    }, [user]);

    // Enviar mensaje
    const sendMessage = (message) => {
        if (socketRef.current && isConnected) {
            socketRef.current.emit('message:send', {
                userId: user.id,
                username: user.username,
                message: message,
                timestamp: new Date().toISOString()
            });
        }
    };

    // Mensajes nuevos
    const onNewMessage = (callback) => {
        if (socketRef.current) {
            socketRef.current.on('message:new', callback);
        }
    };

    // Dejar de escuchar mensajes nuevos
    const offNewMessage = () => {
        if (socketRef.current) {
            socketRef.current.off('message:new');
        }
    };

    const onMessageSaved = (callback) => {
        if (socketRef.current) {
            socketRef.current.on('message:saved', callback);
        }
    };

    const offMessageSaved = (callback) => {
        if (socketRef.current) {
            socketRef.current.off('message:saved', callback);
        }
    };

    return {
        isConnected,
        onlineUsers,
        sendMessage,
        onNewMessage,
        offNewMessage,
        onMessageSaved,
        offMessageSaved
    };
};