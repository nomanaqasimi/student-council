
import Admin from '../models/Admin.js';
import { isDatabaseConnected } from './db.js';

/**
 * Ensure the configured Admin account exists.
 * Existing admin passwords are never automatically overwritten.
 */
export const seedAdminAccount = async () => {
  if (!isDatabaseConnected()) {
    throw new Error('[Admin Seed] Database is not connected.');
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error(
      '[Admin Seed] ADMIN_EMAIL or ADMIN_PASSWORD is missing.'
    );
  }

  try {
    const existing = await Admin.findOne({ email: adminEmail });

    if (existing) {
      console.log(`[Admin Seed] Admin account already exists: ${adminEmail}`);
      return;
    }

    await Admin.create({
      fullName: 'Portal Administrator',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });

    console.log(`[Admin Seed] Admin account created: ${adminEmail}`);
  } catch (error) {
    console.error('[Admin Seed] Failed:', error.message);
    throw error;
  }
};
