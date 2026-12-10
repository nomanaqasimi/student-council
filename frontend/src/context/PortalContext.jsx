import React, { createContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_STUDENTS,
  INITIAL_COUNSELLORS,
  INITIAL_APPOINTMENTS,
} from '../data/mockData';
import { authService } from '../services/authService';
import { adminService } from '../services/adminService';

export const PortalContext = createContext(null);

const isMongoId = (id) => typeof id === 'string' && /^[a-f\d]{24}$/i.test(id);

export const PortalProvider = ({ children }) => {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [counsellors, setCounsellors] = useState(INITIAL_COUNSELLORS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [isLoadingDirectory, setIsLoadingDirectory] = useState(false);
  const [directoryError, setDirectoryError] = useState('');

  // Public/Student search loader: loads active counsellors from MongoDB
  const refreshCounsellors = useCallback(async () => {
    setIsLoadingDirectory(true);
    setDirectoryError('');
    try {
      const response = await authService.getCounsellors();
      const dbCounsellors = response?.data?.counsellors || [];

      const dbEmails = new Set(dbCounsellors.map((c) => c.email.toLowerCase()));
      const remainingSeeded = INITIAL_COUNSELLORS.filter(
        (c) => !dbEmails.has(c.email.toLowerCase())
      );

      setCounsellors([...dbCounsellors, ...remainingSeeded]);
    } catch (error) {
      setDirectoryError(error.message || 'Unable to sync counsellors from server.');
    } finally {
      setIsLoadingDirectory(false);
    }
  }, []);

  // Admin loader: loads ALL students and ALL counsellors (active + disabled) from MongoDB
  const refreshAdminDirectory = useCallback(async () => {
    setIsLoadingDirectory(true);
    setDirectoryError('');
    try {
      const [stuRes, cnsRes] = await Promise.all([
        adminService.getStudents(),
        adminService.getCounsellors(),
      ]);

      const dbStudents = stuRes?.data?.students || [];
      const dbCounsellors = cnsRes?.data?.counsellors || [];

      const stuEmails = new Set(dbStudents.map((s) => s.email.toLowerCase()));
      const cnsEmails = new Set(dbCounsellors.map((c) => c.email.toLowerCase()));

      setStudents([
        ...dbStudents,
        ...INITIAL_STUDENTS.filter((s) => !stuEmails.has(s.email.toLowerCase())),
      ]);
      setCounsellors([
        ...dbCounsellors,
        ...INITIAL_COUNSELLORS.filter((c) => !cnsEmails.has(c.email.toLowerCase())),
      ]);
    } catch (error) {
      setDirectoryError(error.message || 'Unable to load directory from server.');
    } finally {
      setIsLoadingDirectory(false);
    }
  }, []);

  // Clear any previously cached user records from localStorage & load DB counsellors
  useEffect(() => {
    localStorage.removeItem('campuswell_students_v1');
    localStorage.removeItem('campuswell_counsellors_v1');
    localStorage.removeItem('campuswell_appointments_v1');
    refreshCounsellors();
  }, [refreshCounsellors]);

  const updateStudentProfile = (studentId, updates) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, ...updates } : student
      )
    );
  };

  const updateCounsellorProfile = (counsellorId, updates) => {
    setCounsellors((prev) =>
      prev.map((c) => (c.id === counsellorId ? { ...c, ...updates } : c))
    );
  };

  const bookAppointment = ({
    student,
    counsellor,
    concern,
    mode,
    date,
    timeSlot,
    notes,
  }) => {
    const newAppointment = {
      id: `apt-${Math.floor(100 + Math.random() * 900)}-${Date.now().toString().slice(-3)}`,
      studentId: student.id,
      studentName: student.fullName,
      studentEmail: student.email,
      studentDepartment: student.department || 'Academic Department',
      counsellorId: counsellor.id,
      counsellorName: counsellor.fullName,
      counsellorTitle: counsellor.title,
      concern,
      mode,
      date,
      timeSlot,
      notes: notes?.trim() || '',
      status: 'Pending',
      feedback: null,
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    return newAppointment;
  };

  const updateAppointmentStatus = (appointmentId, newStatus) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  };

  const submitFeedback = (appointmentId, { rating, comment }) => {
    let targetCounsellorId = null;

    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === appointmentId) {
          targetCounsellorId = apt.counsellorId;
          return {
            ...apt,
            feedback: {
              rating: Number(rating),
              comment: comment.trim(),
              submittedAt: new Date().toISOString(),
            },
          };
        }
        return apt;
      })
    );

    if (targetCounsellorId) {
      setCounsellors((prev) =>
        prev.map((c) => {
          if (c.id !== targetCounsellorId) return c;
          const totalScore = c.rating * c.reviewCount + Number(rating);
          const nextCount = c.reviewCount + 1;
          return {
            ...c,
            reviewCount: nextCount,
            rating: Number((totalScore / nextCount).toFixed(1)),
          };
        })
      );
    }
  };

  const toggleStudentStatus = async (studentId) => {
    if (isMongoId(studentId)) {
      const response = await adminService.toggleStudentStatus(studentId);
      const updated = response?.data?.student;
      if (updated) {
        setStudents((prev) =>
          prev.map((s) => (s.id === studentId ? updated : s))
        );
      }
      return response;
    }

    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const nextActive = !s.isActive;
        return {
          ...s,
          isActive: nextActive,
          status: nextActive ? 'active' : 'disabled',
        };
      })
    );
  };

  const toggleCounsellorVerified = (counsellorId) => {
    setCounsellors((prev) =>
      prev.map((c) =>
        c.id === counsellorId ? { ...c, isVerified: !c.isVerified } : c
      )
    );
  };

  const toggleCounsellorStatus = async (counsellorId) => {
    if (isMongoId(counsellorId)) {
      const response = await adminService.toggleCounsellorStatus(counsellorId);
      const updated = response?.data?.counsellor;
      if (updated) {
        setCounsellors((prev) =>
          prev.map((c) => (c.id === counsellorId ? updated : c))
        );
      }
      return response;
    }

    setCounsellors((prev) =>
      prev.map((c) => {
        if (c.id !== counsellorId) return c;
        const nextActive = !c.isActive;
        return {
          ...c,
          isActive: nextActive,
          status: nextActive ? 'active' : 'disabled',
        };
      })
    );
  };

  const removeStudent = async (studentId) => {
    if (isMongoId(studentId)) {
      await adminService.deleteStudent(studentId);
    }
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  const removeCounsellor = async (counsellorId) => {
    if (isMongoId(counsellorId)) {
      await adminService.deleteCounsellor(counsellorId);
    }
    setCounsellors((prev) => prev.filter((c) => c.id !== counsellorId));
  };

  return (
    <PortalContext.Provider
      value={{
        students,
        counsellors,
        appointments,
        isLoadingDirectory,
        directoryError,
        refreshCounsellors,
        refreshAdminDirectory,
        updateStudentProfile,
        updateCounsellorProfile,
        bookAppointment,
        updateAppointmentStatus,
        submitFeedback,
        toggleStudentStatus,
        toggleCounsellorVerified,
        toggleCounsellorStatus,
        removeStudent,
        removeCounsellor,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};
