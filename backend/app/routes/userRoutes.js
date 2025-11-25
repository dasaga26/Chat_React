import express from 'express';
import { 
    registerUser, 
    userLogin, 
    getAllUsers
} from '../controllers/user.controller.js';

const router = express.Router();

// Authentication routes
router.post('/users/login', userLogin);
router.post('/users/register', registerUser);

// User routes
router.get('/users', getAllUsers);

export default router;
