import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';
import { useAuthContext } from '../context/AuthContext';
import './Users.css';

export default function Users() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isConnected, onlineUsers } = useSocket();
    const { currentUser } = useAuthContext();

    const filteredUsers = onlineUsers.filter(user => user.userId !== currentUser?.id);

    useEffect(() => {
        if (isConnected) {
            setLoading(true);
            console.log('Usuarios en línea:', onlineUsers);
            setLoading(false);
            setError(null);
        } else {
            setError('No conectado al servidor de chat');
        }
    }, [isConnected, onlineUsers]);

    const handleUserClick = (userName) => {
        navigate(`/chat/${userName}`);
    };

    if (loading) {
        return (
            <div className="users-sidebar">
                <h3>Usuarios</h3>
                <div className="users-loading">Cargando usuarios...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="users-sidebar">
                <h3>Usuarios</h3>
                <div className="users-error">{error}</div>
            </div>
        );
    }

    return (
        <div className="users-sidebar">
            <h3>Usuarios ({filteredUsers.length})</h3>
            <div className="users-list">
                {filteredUsers.length === 0 ? (
                    <div className="users-empty">No hay usuarios disponibles</div>
                ) : (
                    filteredUsers.map((user) => (
                        <div
                            key={user.userId}
                            className="user-item online"
                            onClick={() => handleUserClick(user.nombre)}
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                src={user.avatar || 'https://via.placeholder.com/40'}
                                alt={user.nombre}
                                className="user-avatar"
                                width="150px"
                            />
                            <div className="user-info">
                                <div className="user-name">{user.nombre}</div>
                                <div className="user-status">En línea</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
