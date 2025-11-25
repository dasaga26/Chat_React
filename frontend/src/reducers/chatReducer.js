// Reducer para manejar el estado de los mensajes del chat
// Se usará con useReducer

// Tipos de acciones
export const CHAT_ACTIONS = {
    SET_MESSAGES: 'SET_MESSAGES',
    ADD_MESSAGE: 'ADD_MESSAGE',
    CLEAR_MESSAGES: 'CLEAR_MESSAGES',
    SET_LOADING: 'SET_LOADING',
    SET_ERROR: 'SET_ERROR'
};

// Estado inicial
export const initialState = {
    messages: [],
    loading: false,
    error: null
};

// Reducer
export const chatReducer = (state, action) => {
    switch (action.type) {
        case CHAT_ACTIONS.SET_MESSAGES:
            return {
                ...state,
                messages: action.payload,
                loading: false,
                error: null
            };

        case CHAT_ACTIONS.ADD_MESSAGE:
            return {
                ...state,
                messages: [...state.messages, action.payload]
            };

        case CHAT_ACTIONS.CLEAR_MESSAGES:
            return {
                ...state,
                messages: []
            };

        case CHAT_ACTIONS.SET_LOADING:
            return {
                ...state,
                loading: action.payload
            };

        case CHAT_ACTIONS.SET_ERROR:
            return {
                ...state,
                error: action.payload,
                loading: false
            };

        default:
            return state;
    }
};
