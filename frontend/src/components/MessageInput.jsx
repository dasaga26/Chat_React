import { useState } from 'react';
import './MessageInput.css';

export default function MessageInput({ onSendMessage }) {
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (message.trim() && !sending) {
            setSending(true);
            await onSendMessage(message.trim());
            setMessage('');
            setSending(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="message-input">
            <div className="message-input-wrapper">
                <input
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyPress}
                    disabled={sending}
                />
            </div>
            <button type="submit" disabled={!message.trim() || sending}>
                {sending ? 'Enviando...' : 'Enviar'}
            </button>
        </form>
    );
}
