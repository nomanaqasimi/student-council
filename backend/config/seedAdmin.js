import Admin from '../models/Admin.js';
import { isDatabaseConnected } from './db.js';

/**
 * Ensure the configured Admin account from .env exists in MongoDB with a hashed password.
 */
export const seedAdminAccount = async () => {
  if (!isDatabaseConnected()) return;

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    console.warn('[Admin Seed] ADMIN_EMAIL or ADMIN_PASSWORD not set; skipping admin seed.');
    return;
  }

  try {
    const existing = await Admin.findOne({ email: adminEmail }).select('+password');
    if (!existing) {
      await Admin.create({
        fullName: 'Portal Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log(`[Admin Seed] Admin account ready for ${adminEmail}`);
    } else if (!(await existing.matchPassword(adminPassword))) {
      existing.password = adminPassword;
      await existing.save();
      console.log(`[Admin Seed] Admin credentials synced for ${adminEmail}`);
    }
  } catch (error) {
    console.error(`[Admin Seed] Failed to seed admin account: ${error.message}`);
  }
};
