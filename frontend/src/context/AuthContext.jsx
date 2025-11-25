import { createContext, useContext, useState, useEffect } from 'react';

// Context para manejar la autenticación del usuario
const AuthContext = createContext();

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext debe usarse dentro de AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Obtener usuario actual
    const currentUser = user?.user || null;

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('chat_user', JSON.stringify(userData));
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('chat_user');
    }

    // Cargar usuario guardado
    useEffect(() => {
        const savedUser = localStorage.getItem('chat_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const value = {
        user,
        currentUser,
        setUser,
        loading,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
