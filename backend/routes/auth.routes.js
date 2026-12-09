import { Router } from 'express';
import {
  register,
  login,
  getMe,
  getCounsellorsFromDB,
  getStudentsForAdmin,
} from '../controllers/auth.controller.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

// Read-only directory routes from MongoDB
router.get('/counsellors', getCounsellorsFromDB);
router.get('/students', protect, authorizeRoles('admin'), getStudentsForAdmin);

export default router;
