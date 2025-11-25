import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import MessageList from "../../components/MessageList";
import MessageInput from "../../components/MessageInput";
import { useAuthContext } from '../../context/AuthContext';
import { usePrivateChatContext } from '../../context/PrivateChatContext';
import './PrivateChat.css';
import { useSocket } from "../../context/SocketContext";
import { messageService } from "../../services/messageService";

export default function PrivateChat() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuthContext();
    const { userId } = useParams();
    const { messages, loading, error, loadPrivateMessages } = usePrivateChatContext();
    const { isConnected, onlineUsers } = useSocket();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleReturnGlobalChat = () => {
        navigate('/chat');
    };

    const otherUser = onlineUsers?.find(u => u.nombre === userId);
    const otherUserId = otherUser?.userId;

    useEffect(() => {
        if (otherUserId) {
            loadPrivateMessages(otherUserId);
        }
    }, [otherUserId, loadPrivateMessages]);

    const handleSendMessage = async (contenido) => {
        if (!currentUser?.id || !otherUserId) {
            console.error('Usuario no autenticado o receptor no especificado');
            return;
        }
        await messageService.sendPrivateMessage(currentUser.id, otherUserId, contenido);
    };

    if (userId && userId !== currentUser.id && isConnected) {
        if (!otherUser) {
            navigate('/chat');
        }

        return (
            <div className="chat-page">
                <header className="chat-header">
                    <div className="chat-header-user">
                        <img
                            src={currentUser.avatar}
                            alt={currentUser.nombre}
                            className="chat-header-avatar"
                            width="150px"
                        />
                        <div className="chat-header-info">
                            <h2>{currentUser.nombre}</h2>
                            <p>Conectado</p>
                        </div>
                    </div>

                    <button onClick={handleLogout} className="logout-btn">
                        Cerrar Sesión
                    </button>
                </header>

                <div className="private-chat-top-bar">
                    <img
                        src={otherUser.avatar}
                        alt={otherUser.nombre}
                        className="private-chat-top-avatar"
                    />
                    <div className="private-chat-top-info">
                        <p className="private-chat-top-name">{otherUser.nombre}</p>
                        <span className="private-chat-top-status">En línea</span>
                    </div>
                    <button onClick={handleReturnGlobalChat} className="logout-btn">
                        &lt; Volver al Chat Global
                    </button>
                </div>

                <div className="chat-container">
                    <div className="chat-section" style={{ width: '100%' }}>
                        <MessageList
                            messages={messages}
                            loading={loading}
                            error={error}
                            currentUserId={currentUser.id}
                        />
                        <MessageInput
                            onSendMessage={handleSendMessage}
                        />
                    </div>
                </div>
            </div>
        );
    } else {
        return (
            <div className="chat-page">
                <p>Selecciona un usuario para empezar a chatear</p>
            </div>
        );
    }
}