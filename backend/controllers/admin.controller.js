import mongoose from 'mongoose';
import Student from '../models/Student.js';
import Counsellor from '../models/Counsellor.js';
import { isDatabaseConnected } from '../config/db.js';
import { formatAccount } from './auth.controller.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

const validateObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * @desc    Get all students from MongoDB (both active and disabled)
 * @route   GET /api/v1/admin/students
 * @access  Private (Admin)
 */
export const getAllStudents = async (req, res, next) => {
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

/**
 * @desc    Toggle or set a student's status ('active' <-> 'disabled') in MongoDB
 * @route   PATCH /api/v1/admin/students/:id/status
 * @access  Private (Admin)
 */
export const toggleStudentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      return sendError(res, 'Invalid student ID.', 400);
    }
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const student = await Student.findById(id).select('-password');
    if (!student) {
      return sendError(res, 'Student not found.', 404);
    }

    const currentlyDisabled =
      student.status === 'disabled' || student.isActive === false;
    const requestedStatus = req.body?.status;
    const nextStatus =
      requestedStatus === 'active' || requestedStatus === 'disabled'
        ? requestedStatus
        : currentlyDisabled
        ? 'active'
        : 'disabled';

    student.status = nextStatus;
    student.isActive = nextStatus === 'active';
    await student.save();

    return sendSuccess(
      res,
      `Student account ${nextStatus === 'active' ? 'enabled' : 'disabled'}.`,
      { student: formatAccount(student) }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Permanently delete a student record from MongoDB
 * @route   DELETE /api/v1/admin/students/:id
 * @access  Private (Admin)
 */
export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      return sendError(res, 'Invalid student ID.', 400);
    }
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return sendError(res, 'Student not found.', 404);
    }

    return sendSuccess(res, 'Student permanently deleted from database.', {
      id: deleted._id,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all counsellors from MongoDB (both active and disabled)
 * @route   GET /api/v1/admin/counsellors
 * @access  Private (Admin)
 */
export const getAllCounsellors = async (req, res, next) => {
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
 * @desc    Toggle or set a counsellor's status ('active' <-> 'disabled') in MongoDB
 * @route   PATCH /api/v1/admin/counsellors/:id/status
 * @access  Private (Admin)
 */
export const toggleCounsellorStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      return sendError(res, 'Invalid counsellor ID.', 400);
    }
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const counsellor = await Counsellor.findById(id).select('-password');
    if (!counsellor) {
      return sendError(res, 'Counsellor not found.', 404);
    }

    const currentlyDisabled =
      counsellor.status === 'disabled' || counsellor.isActive === false;
    const requestedStatus = req.body?.status;
    const nextStatus =
      requestedStatus === 'active' || requestedStatus === 'disabled'
        ? requestedStatus
        : currentlyDisabled
        ? 'active'
        : 'disabled';

    counsellor.status = nextStatus;
    counsellor.isActive = nextStatus === 'active';
    await counsellor.save();

    return sendSuccess(
      res,
      `Counsellor account ${nextStatus === 'active' ? 'enabled' : 'disabled'}.`,
      { counsellor: formatAccount(counsellor) }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Permanently delete a counsellor record from MongoDB
 * @route   DELETE /api/v1/admin/counsellors/:id
 * @access  Private (Admin)
 */
export const deleteCounsellor = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateObjectId(id)) {
      return sendError(res, 'Invalid counsellor ID.', 400);
    }
    if (!isDatabaseConnected()) {
      return sendError(res, 'Database connection is not active.', 503);
    }

    const deleted = await Counsellor.findByIdAndDelete(id);
    if (!deleted) {
      return sendError(res, 'Counsellor not found.', 404);
    }

    return sendSuccess(res, 'Counsellor permanently deleted from database.', {
      id: deleted._id,
    });
  } catch (error) {
    next(error);
  }
};
