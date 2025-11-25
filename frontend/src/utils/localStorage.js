// Utilidades para manejar localStorage

const USER_STORAGE_KEY = 'chat_user';

export const storage = {
    // Guardar usuario en localStorage
    saveUser: (user) => {
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
        } catch (error) {
            console.error('Error al guardar usuario:', error);
        }
    },

    // Obtener usuario de localStorage
    getUser: () => {
        try {
            const user = localStorage.getItem(USER_STORAGE_KEY);
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error al obtener usuario:', error);
            return null;
        }
    },

    // Eliminar usuario de localStorage
    removeUser: () => {
        try {
            localStorage.removeItem(USER_STORAGE_KEY);
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
        }
    },

    // Limpiar todo el localStorage
    clear: () => {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error al limpiar localStorage:', error);
        }
    }
};
