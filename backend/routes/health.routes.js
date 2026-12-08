import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';

const router = Router();

/**
 * @desc    API & Database health check
 * @route   GET /api/v1/health
 * @access  Public
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    service: 'Student Counselling & Guidance Portal Auth API',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString(),
  });
});

export default router;
