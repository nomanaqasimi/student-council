import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Counsellor Schema -> 'counsellors' collection in MongoDB
 * All new counsellor registrations start as status: 'pending' (isApproved: false).
 */
const counsellorSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    role: {
      type: String,
      default: 'counsellor',
      immutable: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      trim: true,
      default: 'Campus Guidance Counsellor',
    },
    qualifications: {
      type: String,
      trim: true,
      default: 'M.A. / M.Sc. Counselling Psychology',
    },
    experienceYears: {
      type: Number,
      default: 2,
    },
    specializations: {
      type: [String],
      default: ['Academic Stress & Focus', 'Personal Development & Well-being'],
    },
    languages: {
      type: [String],
      default: ['English'],
    },
    sessionModes: {
      type: [String],
      default: ['Online Video'],
    },
    bio: {
      type: String,
      default:
        'Dedicated campus counsellor supporting student academic growth, career clarity, and emotional well-being.',
    },
    availableSlots: {
      type: [String],
      default: ['10:00 AM', '02:00 PM', '04:00 PM'],
    },
    rating: {
      type: Number,
      default: 5.0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'counsellors',
  }
);

counsellorSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

counsellorSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const Counsellor = mongoose.model('Counsellor', counsellorSchema);

export default Counsellor;
