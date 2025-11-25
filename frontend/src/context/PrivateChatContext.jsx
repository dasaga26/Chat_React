import { createContext, useContext, useCallback, useReducer, useEffect, useState } from 'react';
import { useAuthContext } from './AuthContext';
import { useSocket } from './SocketContext';
import { chatReducer, initialState, CHAT_ACTIONS } from '../reducers/ChatReducer';
import { messageService } from '../services/messageService';

const PrivateChatContext = createContext();

export const usePrivateChatContext = () => {
    const context = useContext(PrivateChatContext);
    if (!context) {
        throw new Error('usePrivateChatContext debe usarse dentro de PrivateChatProvider');
    }
    return context;
};

export const PrivateChatProvider = ({ children }) => {
    const { currentUser } = useAuthContext();
    const { socket } = useSocket();
    const [state, dispatch] = useReducer(chatReducer, initialState);
    const [activeConversation, setActiveConversation] = useState(null);

    const loadPrivateMessages = useCallback(async (otherUserId) => {
        if (!currentUser?.id) return;

        try {
            dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: true });
            const data = await messageService.getPrivateMessages(currentUser.id, otherUserId);
            dispatch({ type: CHAT_ACTIONS.SET_MESSAGES, payload: data });
            setActiveConversation(otherUserId);
        } catch (error) {
            dispatch({ type: CHAT_ACTIONS.SET_ERROR, payload: error.message });
            console.error('Error al cargar mensajes privados:', error);
        }
    }, [currentUser]);

    useEffect(() => {
        if (!socket || !currentUser || !activeConversation) return;

        const handlePrivateMessageSaved = (message) => {
            const isRelevant =
                (message.usuario._id === currentUser.id && message.destinatario._id === activeConversation) ||
                (message.usuario._id === activeConversation && message.destinatario._id === currentUser.id);

            if (isRelevant) {
                console.log('Nuevo mensaje privado guardado, recargando conversación');
                loadPrivateMessages(activeConversation);
            }
        };

        socket.on('private:message:saved', handlePrivateMessageSaved);

        return () => {
            socket.off('private:message:saved', handlePrivateMessageSaved);
        };
    }, [socket, currentUser, activeConversation, loadPrivateMessages]);

    const clearPrivateMessages = useCallback(() => {
        dispatch({ type: CHAT_ACTIONS.CLEAR_MESSAGES });
        setActiveConversation(null);
    }, []);

    const value = {
        messages: state.messages,
        loading: state.loading,
        error: state.error,
        activeConversation,
        loadPrivateMessages,
        clearPrivateMessages,
    };

    return (
        <PrivateChatContext.Provider value={value}>
            {children}
        </PrivateChatContext.Provider>
    );
};
