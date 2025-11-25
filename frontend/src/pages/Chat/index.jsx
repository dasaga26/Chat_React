import { useNavigate } from "react-router-dom";
import MessageList from "../../components/MessageList";
import MessageInput from "../../components/MessageInput";
import Users from "../../components/Users";
import { useAuthContext } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import './Chat.css';

export default function Chat() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuthContext();
    const { messages, loading, error, sendMessage } = useChat();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSendMessage = async (contenido) => {
        try {
            await sendMessage(contenido);
        } catch (error) {
            console.error('Error al enviar mensaje:', error);
        }
    };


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

            <div className="chat-container">
                <Users />
                <div className="chat-section">
                    <MessageList
                        messages={messages}
                        loading={loading}
                        error={error}
                        currentUserId={currentUser.id}
                    />
                    <MessageInput onSendMessage={handleSendMessage} />
                </div>
            </div>
        </div>
    );

}