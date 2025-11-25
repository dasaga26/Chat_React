import User from '../models/User.js';

// Registro
export const registerUser = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        
        if (!nombre || !email || !password) {
            return res.status(400).json({ error: 'Todos los campos son requeridos' });
        }
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'El email ya está registrado' });
        }
        
        const user = new User({ nombre, email, password });
        await user.save();
        
        res.status(201).json({ 
            user: { 
                id: user._id, 
                nombre: user.nombre, 
                email: user.email, 
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Login
export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email y contraseña son requeridos' });
        }
        
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(401).json({ error: 'Credenciales incorrectas' });
        }
        
        const isValidPassword = await user.comparePassword(password);
        
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Credenciales incorrectas' });
        }
        
        res.json({ 
            user: { 
                id: user._id, 
                nombre: user.nombre, 
                email: user.email, 
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener todos los usuarios
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .sort({ nombre: 1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
