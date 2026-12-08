import React, { createContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_STUDENTS,
  INITIAL_COUNSELLORS,
  INITIAL_APPOINTMENTS,
} from '../data/mockData';
import { authService } from '../services/authService';

export const PortalContext = createContext(null);

export const PortalProvider = ({ children }) => {
  // Keep user lists purely in-memory; registered users live in MongoDB
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [counsellors, setCounsellors] = useState(INITIAL_COUNSELLORS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);

  const refreshCounsellors = useCallback(async () => {
    try {
      const response = await authService.getCounsellors();
      const dbCounsellors = response?.data?.counsellors || [];

      const dbEmails = new Set(dbCounsellors.map((c) => c.email.toLowerCase()));
      const remainingSeeded = INITIAL_COUNSELLORS.filter(
        (c) => !dbEmails.has(c.email.toLowerCase())
      );

      setCounsellors([...dbCounsellors, ...remainingSeeded]);
    } catch {
      // Keep fallback seeded counsellors if backend is unreachable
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

  // Book a new counselling appointment (defaults to Pending)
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

  const toggleStudentStatus = (studentId) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, isActive: !s.isActive } : s))
    );
  };

  const toggleCounsellorVerified = (counsellorId) => {
    setCounsellors((prev) =>
      prev.map((c) =>
        c.id === counsellorId ? { ...c, isVerified: !c.isVerified } : c
      )
    );
  };

  const toggleCounsellorStatus = (counsellorId) => {
    setCounsellors((prev) =>
      prev.map((c) => (c.id === counsellorId ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const removeStudent = (studentId) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  const removeCounsellor = (counsellorId) => {
    setCounsellors((prev) => prev.filter((c) => c.id !== counsellorId));
  };

  return (
    <PortalContext.Provider
      value={{
        students,
        counsellors,
        appointments,
        refreshCounsellors,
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
