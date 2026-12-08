import jwt from 'jsonwebtoken';

/**
 * Generate a signed JWT for an authenticated user.
 */
export const generateToken = (userId, role) => {
  const secret = process.env.JWT_SECRET || 'campuswell_dev_jwt_secret_change_in_production';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  return jwt.sign({ id: userId, role }, secret, { expiresIn });
};
