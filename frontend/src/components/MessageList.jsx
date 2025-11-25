import { useEffect, useRef } from 'react';
import './MessageList.css';

export default function MessageList({ messages = [], loading, error, currentUserId }) {
    const messagesEndRef = useRef(null);

    // Auto-scroll al último mensaje
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const formatTime = (date) => {
        const messageDate = new Date(date);
        const now = new Date();
        const diffInHours = (now - messageDate) / (1000 * 60 * 60);

        if (diffInHours < 24) {
            return messageDate.toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit'
            });
        } else {
            return messageDate.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'short'
            });
        }
    };

    if (loading && messages.length === 0) {
        return (
            <div className="message-list">
                <div className="message-list-status">Cargando mensajes...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="message-list">
                <div className="message-list-error">Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="message-list">
            {messages.length === 0 ? (
                <div className="message-list-empty">
                    No hay mensajes aún. ¡Sé el primero en escribir! 💬
                </div>
            ) : (
                messages.map((msg) => {
                    const isOwn = msg.usuario?.id === currentUserId || msg.usuario?._id === currentUserId;

                    return (
                        <div key={msg._id} className={`message ${isOwn ? 'own' : ''}`}>
                            <img
                                src={msg.usuario?.avatar || 'https://via.placeholder.com/40'}
                                alt={msg.usuario?.nombre || 'Usuario'}
                                className="message-avatar"
                                width="150px"
                            />
                            <div className="message-content">
                                <div className="message-header">
                                    <span className="message-author">
                                        {isOwn ? 'Tú' : (msg.usuario?.nombre || 'Usuario')}
                                    </span>
                                    <span className="message-time">
                                        {formatTime(msg.createdAt || new Date())}
                                    </span>
                                </div>
                                <div className="message-bubble">
                                    {msg.contenido}
                                </div>
                            </div>
                        </div>
                    );
                })
            )}
            <div ref={messagesEndRef} />
        </div>
    );
}
