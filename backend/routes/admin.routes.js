import { Router } from 'express';
import {
  getAllStudents,
  toggleStudentStatus,
  deleteStudent,
  getAllCounsellors,
  toggleCounsellorStatus,
  deleteCounsellor,
} from '../controllers/admin.controller.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

// All admin management routes require a valid Admin JWT
router.use(protect, authorizeRoles('admin'));

// Student management
router.get('/students', getAllStudents);
router.patch('/students/:id/status', toggleStudentStatus);
router.delete('/students/:id', deleteStudent);

// Counsellor management
router.get('/counsellors', getAllCounsellors);
router.patch('/counsellors/:id/status', toggleCounsellorStatus);
router.delete('/counsellors/:id', deleteCounsellor);

export default router;
