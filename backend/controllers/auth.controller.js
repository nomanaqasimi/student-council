import Student from '../models/Student.js';
import Counsellor from '../models/Counsellor.js';
import { isDatabaseConnected } from '../config/db.js';
import { generateToken } from '../utils/generateToken.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

const formatAccount = (doc) => {
  const base = {
    id: doc._id,
    fullName: doc.fullName,
    email: doc.email,
    role: doc.role,
    status: doc.status,
    isApproved: doc.isApproved,
    createdAt: doc.createdAt,
  };

  if (doc.role === 'student') {
    return {
      ...base,
      department: doc.department,
      academicYear: doc.academicYear,
    };
  }

  return {
    ...base,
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
    isVerified: Boolean(doc.isApproved),
    isActive: doc.isActive !== false,
  };
};

/**
 * @desc    Register a new Student (active) or Counsellor (pending) into its own MongoDB collection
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

    const [existingStudent, existingCounsellor] = await Promise.all([
      Student.findOne({ email: normalizedEmail }),
      Counsellor.findOne({ email: normalizedEmail }),
    ]);

    if (existingStudent || existingCounsellor) {
      return sendError(res, 'An account with this email already exists.', 409);
    }

    let createdAccount;
    if (role === 'counsellor') {
      // Counsellor registrations start in pending state until approved
      createdAccount = await Counsellor.create({
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        role: 'counsellor',
        status: 'pending',
        isApproved: false,
      });
    } else {
      // Students are active immediately (appointments start as pending when booked)
      createdAccount = await Student.create({
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        role: 'student',
        status: 'active',
        isApproved: true,
      });
    }

    const token = generateToken(createdAccount._id, createdAccount.role);

    return sendSuccess(
      res,
      role === 'counsellor'
        ? 'Counsellor registration submitted. Your account request is currently pending approval.'
        : 'Student account registered successfully.',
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
 * @desc    Authenticate student or counsellor against MongoDB collections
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

    const [studentDoc, counsellorDoc] = await Promise.all([
      Student.findOne({ email: normalizedEmail }).select('+password'),
      Counsellor.findOne({ email: normalizedEmail }).select('+password'),
    ]);

    const account = counsellorDoc || studentDoc;

    if (!account || !(await account.matchPassword(password))) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const token = generateToken(account._id, account.role);

    return sendSuccess(
      res,
      account.role === 'counsellor' && account.status === 'pending'
        ? 'Login successful. Your counsellor account is still pending approval.'
        : 'Login successful.',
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
 * @desc    Fetch counsellors saved in MongoDB so they appear in frontend search
 * @route   GET /api/v1/auth/counsellors
 * @access  Public
 */
export const getCounsellorsFromDB = async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const counsellors = await Counsellor.find({})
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
 * @desc    List pending counsellor registration requests
 * @route   GET /api/v1/auth/requests/pending
 * @access  Private (JWT required)
 */
export const getPendingRequests = async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const pendingCounsellors = await Counsellor.find({ status: 'pending' })
      .select('-password')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 'Pending counsellor requests retrieved.', {
      count: pendingCounsellors.length,
      requests: pendingCounsellors.map(formatAccount),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Approve request endpoint (intentionally disabled for now)
 * @route   PATCH /api/v1/auth/requests/:id/approve
 * @access  Stub
 */
export const approveRequest = async (req, res) => {
  return sendError(
    res,
    'Approval functionality is not active right now. Counsellor requests remain in pending status.',
    501
  );
};
