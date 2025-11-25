import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Chat from "../pages/Chat";
import PrivateChat from "../pages/PrivateChat";

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuthContext();

    if (loading) {
        return <div>Cargando...</div>;
    }

    return user ? children : <Navigate to="/login" />;
};

// Componente para rutas públicas (solo accesibles sin login)
const PublicRoute = ({ children }) => {
    const { user, loading } = useAuthContext();

    if (loading) {
        return <div>Cargando...</div>;
    }

    return !user ? children : <Navigate to="/chat" />;
};

export function AppRouter() {
    return (
        <Routes>
            {/* Rutas públicas */}
            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                }
            />
            <Route
                path="/register"
                element={
                    <PublicRoute>
                        <Register />
                    </PublicRoute>
                }
            />

            {/* Rutas protegidas */}
            <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                        <Chat />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/chat/:userId"
                element={
                    <ProtectedRoute>
                        <PrivateChat />
                    </ProtectedRoute>
                }
            />

            {/* Redirección por defecto */}
            <Route path="/" element={<Navigate to="/chat" />} />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
}

