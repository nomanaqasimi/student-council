import { Router } from 'express';
import {
  register,
  login,
  getMe,
  getCounsellorsFromDB,
  getPendingRequests,
  approveRequest,
} from '../controllers/auth.controller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

// Read-only counsellors directory from MongoDB
router.get('/counsellors', getCounsellorsFromDB);

// Pending requests inspection + unimplemented approve stub
router.get('/requests/pending', protect, getPendingRequests);
router.patch('/requests/:id/approve', approveRequest);

export default router;
