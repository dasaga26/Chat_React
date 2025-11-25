// import { get } from 'mongoose';
import { fetchAPI } from './api';

// Servicio para manejar los mensajes del chat

export const messageService = {
    // Obtener todos los mensajes
    getAllMessages: async (limit = 100) => {
        return fetchAPI(`/messages?limit=${limit}`, {
            method: 'GET'
        });
    },

    // Enviar un mensaje
    sendMessage: async (usuario, contenido) => {
        return fetchAPI('/messages', {
            method: 'POST',
            body: JSON.stringify({ usuario, contenido })
        });
    },

    getPrivateMessages: async (userId1, userId2, limit = 100) => {
        return fetchAPI(`/messages/private/conversation?userId=${userId1}&otherUserId=${userId2}&limit=${limit}`, {
            method: 'GET'
        });
    },

    sendPrivateMessage: async (userId, destinatarioId, contenido) => {
        return fetchAPI('/messages/private', {
            method: 'POST',
            body: JSON.stringify({ usuario: userId, destinatario: destinatarioId, contenido })
        });
    }
};
