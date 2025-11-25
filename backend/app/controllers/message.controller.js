import Message from '../models/Message.js';
import { socketIO } from '../../index.js';

// Enviar mensaje
export const sendMessage = async (req, res) => {
    try {
        const { usuario, contenido } = req.body;

        if (!usuario || !contenido || contenido.trim() === '') {
            return res.status(400).json({ error: 'Usuario y contenido son requeridos' });
        }

        const message = new Message({
            usuario,
            contenido: contenido.trim(),
            esPrivado: false
        });

        await message.save();
        await message.populate('usuario', 'nombre email avatar');

        // Emitir evento a todos los clientes conectados para que recarguen los mensajes
        socketIO.emit('message:saved', message);

        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Enviar mensaje privado
export const sendPrivateMessage = async (req, res) => {
    try {
        const { usuario, contenido, destinatario } = req.body;

        if (!usuario || !contenido || !destinatario || contenido.trim() === '') {
            return res.status(400).json({ error: 'Usuario, destinatario y contenido son requeridos' });
        }

        if (usuario === destinatario) {
            return res.status(400).json({ error: 'No puedes enviar mensajes privados a ti mismo' });
        }

        const message = new Message({
            usuario,
            contenido: contenido.trim(),
            destinatario,
            esPrivado: true
        });

        await message.save();
        await message.populate('usuario', 'nombre email avatar');
        await message.populate('destinatario', 'nombre email avatar');

        socketIO.emit('private:message:saved', message);

        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener todos los mensajes
export const getAllMessages = async (req, res) => {
    try {
        const { limit = 100 } = req.query;

        const messages = await Message.find({ esPrivado: false })
            .populate('usuario', 'nombre email avatar')
            .sort({ createdAt: 1 })
            .limit(parseInt(limit));

        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener mensajes privados entre dos usuarios
export const getPrivateMessages = async (req, res) => {
    try {
        const { userId, otherUserId, limit = 100 } = req.query;

        if (!userId || !otherUserId) {
            return res.status(400).json({ error: 'userId y otherUserId son requeridos' });
        }

        const messages = await Message.find({
            esPrivado: true,
            $or: [
                { usuario: userId, destinatario: otherUserId },
                { usuario: otherUserId, destinatario: userId }
            ]
        })
            .populate('usuario', 'nombre email avatar')
            .populate('destinatario', 'nombre email avatar')
            .sort({ createdAt: 1 })
            .limit(parseInt(limit));

        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
