import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Función para generar avatar automáticamente
function generateAvatar(email) {
    const style = 'avataaars';
    return `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(email)}`;
}

const userSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        default: function() {
            return generateAvatar(this.email);
        }
    }
}, {
    timestamps: true
});

// Middleware para generar avatar y hashear contraseña
userSchema.pre('save', async function(next) {
    if (!this.avatar || this.isModified('email')) {
        this.avatar = generateAvatar(this.email);
    }
    
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    
    next();
});

// Método para comparar contraseñas
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

export default mongoose.model('User', userSchema);
