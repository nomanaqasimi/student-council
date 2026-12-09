import { Router } from 'express';
import {
  register,
  login,
  getMe,
  getCounsellorsFromDB,
  getStudentsForAdmin,
} from '../controllers/auth.controller.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Authentication routes (with stricter auth rate limiter on login/register)
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.get('/me', protect, getMe);

// Read-only directory routes from MongoDB
router.get('/counsellors', getCounsellorsFromDB);
router.get('/students', protect, authorizeRoles('admin'), getStudentsForAdmin);

export default router;
