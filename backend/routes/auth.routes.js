import { Router } from 'express';
import {
  register,
  login,
  getMe,
  getCounsellorsFromDB,
} from '../controllers/auth.controller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

// Read-only counsellors directory from MongoDB
router.get('/counsellors', getCounsellorsFromDB);

export default router;
