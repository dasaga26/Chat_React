import express from 'express';
import {
    sendMessage,
    getAllMessages,
    sendPrivateMessage,
    getPrivateMessages
} from '../controllers/message.controller.js';

const router = express.Router();

// Enviar mensaje grupal
router.post('/messages', sendMessage);

// Obtener todos los mensajes grupales
router.get('/messages', getAllMessages);

// Enviar mensaje privado
router.post('/messages/private', sendPrivateMessage);

// Obtener mensajes privados entre dos usuarios
router.get('/messages/private/conversation', getPrivateMessages);

export default router;
