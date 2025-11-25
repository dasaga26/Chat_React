import { createContext, useContext, useCallback, useReducer, useEffect } from 'react';
import { chatReducer, initialState, CHAT_ACTIONS } from '../reducers/chatReducer';
import { messageService } from '../services/messageService';
import { useAuthContext } from './AuthContext';
import { useSocket } from './SocketContext';

const ChatContext = createContext();

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat debe usarse dentro de ChatProvider');
    }
    return context;
};

export const ChatProvider = ({ children }) => {
    const { currentUser } = useAuthContext();
    const { socket } = useSocket();
    const [state, dispatch] = useReducer(chatReducer, initialState);

    const loadMessages = useCallback(async () => {
        try {
            dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: true });
            const data = await messageService.getAllMessages();
            dispatch({ type: CHAT_ACTIONS.SET_MESSAGES, payload: data });
        } catch (error) {
            dispatch({ type: CHAT_ACTIONS.SET_ERROR, payload: error.message });
            console.error('Error al cargar mensajes:', error);
        }
    }, []);

    const sendMessage = useCallback(async (contenido) => {
        if (!currentUser?.id) {
            console.error('Usuario no autenticado');
            return;
        }

        try {
            const newMessage = await messageService.sendMessage(currentUser.id, contenido);
            dispatch({ type: CHAT_ACTIONS.ADD_MESSAGE, payload: newMessage });
            return newMessage;
        } catch (error) {
            dispatch({ type: CHAT_ACTIONS.SET_ERROR, payload: error.message });
            console.error('Error al enviar mensaje:', error);
            throw error;
        }
    }, [currentUser]);

    useEffect(() => {
        if (currentUser) {
            loadMessages();
        }
    }, [currentUser, loadMessages]);

    useEffect(() => {
        if (!socket || !currentUser) return;

        const handleMessageSaved = (message) => {
            console.log('Nuevo mensaje guardado:', message);
            loadMessages();
        };

        socket.on('message:saved', handleMessageSaved);

        return () => {
            socket.off('message:saved', handleMessageSaved);
        };
    }, [socket, currentUser, loadMessages]);

    const value = {
        messages: state.messages,
        loading: state.loading,
        error: state.error,
        sendMessage,
        loadMessages,
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};
