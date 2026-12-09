import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Admin Schema -> 'admins' collection in MongoDB
 * Public registration is blocked; seeded securely from environment config.
 */
const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      default: 'CampusWell Admin',
    },
    email: {
      type: String,
      required: [true, 'Admin email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Admin password is required'],
      select: false,
    },
    role: {
      type: String,
      default: 'admin',
      immutable: true,
    },
  },
  {
    timestamps: true,
    collection: 'admins',
  }
);

adminSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

adminSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
