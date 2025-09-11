import express from 'express';
import { register,login } from '../controller/authController.js';

const authRouter = express.Router(); // Changed name to be more specific

// POST /register
authRouter.post('/register', register);

// POST /login
authRouter.post('/login', login);

export default authRouter;