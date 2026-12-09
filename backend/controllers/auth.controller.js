import Student from '../models/Student.js';
import Counsellor from '../models/Counsellor.js';
import Admin from '../models/Admin.js';
import { isDatabaseConnected } from '../config/db.js';
import { generateToken } from '../utils/generateToken.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

export const formatAccount = (doc) => {
  const base = {
    id: doc._id,
    fullName: doc.fullName,
    email: doc.email,
    role: doc.role,
    createdAt: doc.createdAt,
  };

  if (doc.role === 'admin') {
    return base;
  }

  const isAccountActive = doc.status !== 'disabled' && doc.isActive !== false;
  const accountStatus = isAccountActive ? 'active' : 'disabled';

  if (doc.role === 'student') {
    return {
      ...base,
      status: accountStatus,
      isActive: isAccountActive,
      studentId: `CW-${String(doc._id).slice(-4).toUpperCase()}`,
      department: doc.department || 'General Studies',
      academicYear: doc.academicYear || '1st Year (Semester 1)',
      gpa: 'N/A',
    };
  }

  return {
    ...base,
    status: accountStatus,
    isActive: isAccountActive,
    title: doc.title || 'Campus Guidance Counsellor',
    qualifications: doc.qualifications || 'Counselling Psychology',
    experienceYears: doc.experienceYears ?? 2,
    specializations:
      Array.isArray(doc.specializations) && doc.specializations.length > 0
        ? doc.specializations
        : ['Academic Stress & Focus', 'Personal Development & Well-being'],
    languages:
      Array.isArray(doc.languages) && doc.languages.length > 0
        ? doc.languages
        : ['English'],
    sessionModes:
      Array.isArray(doc.sessionModes) && doc.sessionModes.length > 0
        ? doc.sessionModes
        : ['Online Video'],
    bio:
      doc.bio ||
      'Dedicated campus counsellor supporting student academic growth and well-being.',
    availableSlots:
      Array.isArray(doc.availableSlots) && doc.availableSlots.length > 0
        ? doc.availableSlots
        : ['10:00 AM', '02:00 PM', '04:00 PM'],
    rating: doc.rating ?? 5.0,
    reviewCount: doc.reviewCount ?? 0,
    isVerified: true,
  };
};

/**
 * @desc    Register a new Student or Counsellor (status defaults to 'active')
 * @route   POST /api/v1/auth/register
 * @access  Public (Admin registration blocked)
 */
export const register = async (req, res, next) => {
  try {
    const { fullName, email, password, role = 'student' } = req.body;

    if (!fullName || !fullName.trim() || !email || !password) {
      return sendError(res, 'Full name, email, and password are required.', 400);
    }

    if (password.length < 6) {
      return sendError(res, 'Password must be at least 6 characters long.', 400);
    }

    if (role !== 'student' && role !== 'counsellor') {
      return sendError(
        res,
        'Public registration is only permitted for student and counsellor roles.',
        403
      );
    }

    if (!isDatabaseConnected()) {
      return sendError(
        res,
        'Database connection is not active. Please start MongoDB before registering.',
        503
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const [existingStudent, existingCounsellor, existingAdmin] = await Promise.all([
      Student.findOne({ email: normalizedEmail }),
      Counsellor.findOne({ email: normalizedEmail }),
      Admin.findOne({ email: normalizedEmail }),
    ]);

    if (existingStudent || existingCounsellor || existingAdmin) {
      return sendError(res, 'An account with this email already exists.', 409);
    }

    const Model = role === 'counsellor' ? Counsellor : Student;

    const createdAccount = await Model.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      role,
      status: 'active',
      isActive: true,
    });

    const token = generateToken(createdAccount._id, createdAccount.role);

    return sendSuccess(
      res,
      'Registration successful.',
      {
        token,
        user: formatAccount(createdAccount),
      },
      201
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate admin, counsellor, or student against MongoDB collections
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 'Email and password are required.', 400);
    }

    if (!isDatabaseConnected()) {
      return sendError(
        res,
        'Database connection is not active. Please start MongoDB before logging in.',
        503
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const [adminDoc, counsellorDoc, studentDoc] = await Promise.all([
      Admin.findOne({ email: normalizedEmail }).select('+password'),
      Counsellor.findOne({ email: normalizedEmail }).select('+password'),
      Student.findOne({ email: normalizedEmail }).select('+password'),
    ]);

    const account = adminDoc || counsellorDoc || studentDoc;

    if (!account || !(await account.matchPassword(password))) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    if (
      account.role !== 'admin' &&
      (account.status === 'disabled' || account.isActive === false)
    ) {
      return sendError(
        res,
        'Your account has been disabled by an administrator.',
        403
      );
    }

    const token = generateToken(account._id, account.role);

    return sendSuccess(
      res,
      'Login successful.',
      {
        token,
        user: formatAccount(account),
      },
      200
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current authenticated user profile from MongoDB
 * @route   GET /api/v1/auth/me
 * @access  Private (JWT required)
 */
export const getMe = async (req, res) => {
  return sendSuccess(res, 'Authenticated user retrieved.', {
    user: formatAccount(req.user),
  });
};

/**
 * @desc    Fetch active counsellors saved in MongoDB for public & student search
 * @route   GET /api/v1/auth/counsellors
 * @access  Public
 */
export const getCounsellorsFromDB = async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const counsellors = await Counsellor.find({
      status: { $ne: 'disabled' },
      isActive: { $ne: false },
    })
      .select('-password')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 'Counsellors retrieved.', {
      count: counsellors.length,
      counsellors: counsellors.map(formatAccount),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch students saved in MongoDB (Admin only)
 * @route   GET /api/v1/auth/students
 * @access  Private (Admin)
 */
export const getStudentsForAdmin = async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const students = await Student.find({})
      .select('-password')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 'Students retrieved.', {
      count: students.length,
      students: students.map(formatAccount),
    });
  } catch (error) {
    next(error);
  }
};
