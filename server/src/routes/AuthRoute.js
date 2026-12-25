
import express from 'express';

import { loginUser, registerUser, refreshAccessToken } from '../controllers/AuthContoller.js';

const router = express.Router();

// POST: Register a new user
router.post('/register', registerUser);

// POST: Login existing user
router.post('/login', loginUser);

router.post('/refresh-token', refreshAccessToken);
export default router;
