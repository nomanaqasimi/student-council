import jwt from 'jsonwebtoken';
import Student from '../models/Student.js';
import Counsellor from '../models/Counsellor.js';
import Admin from '../models/Admin.js';
import { isDatabaseConnected } from '../config/db.js';
import { sendError } from '../utils/apiResponse.js';

/**
 * Protect routes by verifying Bearer JWT and loading user from
 * 'admins', 'counsellors', or 'students' MongoDB collection.
 */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Not authorized. Missing Bearer token.', 401);
    }

    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active. Please start MongoDB.', 503);
    }

    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET || 'campuswell_dev_jwt_secret_change_in_production';
    const decoded = jwt.verify(token, secret);

    const Model =
      decoded.role === 'admin'
        ? Admin
        : decoded.role === 'counsellor'
        ? Counsellor
        : Student;

    const user = await Model.findById(decoded.id).select('-password');

    if (!user) {
      return sendError(res, 'Not authorized. User account no longer exists.', 401);
    }

    if (user.status === 'disabled' || user.isActive === false) {
      return sendError(
        res,
        'Your account has been disabled by an administrator.',
        403
      );
    }

    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 'Not authorized. Invalid or expired token.', 401);
  }
};

/**
 * Restrict route access to specific user roles.
 */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendError(
        res,
        `Access denied. Role '${req.user?.role || 'unknown'}' is not authorized.`,
        403
      );
    }
    next();
  };
};
