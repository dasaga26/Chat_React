import { fetchAPI } from './api';

// Servicio para manejar la autenticación

export const authService = {
    // Login de usuario
    login: async (email, password) => {
        return fetchAPI('/users/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    },

    // Registro de usuario
    register: async (nombre, email, password) => {
        return fetchAPI('/users/register', {
            method: 'POST',
            body: JSON.stringify({ nombre, email, password })
        });
    },

    // Obtener todos los usuarios
    getAllUsers: async () => {
        return fetchAPI('/users', {
            method: 'GET'
        });
    },

    // Obtener los usuarios que estén conectados
    getConectedUsers: async () => {
        return fetchAPI('/users/conected', {
            method: 'GET'
        });
    }
};
