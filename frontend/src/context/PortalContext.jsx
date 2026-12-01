import React, { createContext, useState, useEffect } from 'react';
import {
  INITIAL_STUDENTS,
  INITIAL_COUNSELLORS,
  INITIAL_APPOINTMENTS,
} from '../data/mockData';

export const PortalContext = createContext(null);

const STORAGE_KEYS = {
  STUDENTS: 'campuswell_students_v1',
  COUNSELLORS: 'campuswell_counsellors_v1',
  APPOINTMENTS: 'campuswell_appointments_v1',
};

const loadStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const PortalProvider = ({ children }) => {
  const [students, setStudents] = useState(() =>
    loadStored(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS)
  );
  const [counsellors, setCounsellors] = useState(() =>
    loadStored(STORAGE_KEYS.COUNSELLORS, INITIAL_COUNSELLORS)
  );
  const [appointments, setAppointments] = useState(() =>
    loadStored(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUNSELLORS, JSON.stringify(counsellors));
  }, [counsellors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
  }, [appointments]);

  // Register a new student or counsellor record into the portal directory
  const registerMemberProfile = ({ fullName, email, role }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (role === 'student') {
      const exists = students.some((s) => s.email.toLowerCase() === normalizedEmail);
      if (exists) return students.find((s) => s.email.toLowerCase() === normalizedEmail);

      const newStudent = {
        id: `stu-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        role: 'student',
        studentId: `CW-${Math.floor(1000 + Math.random() * 9000)}`,
        department: 'General Studies',
        academicYear: '1st Year (Semester 1)',
        gpa: 'N/A',
        phone: '',
        academicGoals: '',
        preferredMode: 'Online Video',
        isActive: true,
        joinedAt: new Date().toISOString().split('T')[0],
      };
      setStudents((prev) => [newStudent, ...prev]);
      return newStudent;
    }

    if (role === 'counsellor') {
      const exists = counsellors.some((c) => c.email.toLowerCase() === normalizedEmail);
      if (exists) return counsellors.find((c) => c.email.toLowerCase() === normalizedEmail);

      const newCounsellor = {
        id: `cns-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        role: 'counsellor',
        title: 'Campus Guidance Counsellor',
        qualifications: 'M.A. / M.Sc. Counselling Psychology',
        experienceYears: 2,
        specializations: ['Academic Stress & Focus', 'Personal Development & Well-being'],
        languages: ['English'],
        sessionModes: ['Online Video'],
        bio: 'Dedicated campus counsellor supporting student academic growth and emotional well-being.',
        availableSlots: ['10:00 AM', '02:00 PM', '04:00 PM'],
        rating: 5.0,
        reviewCount: 0,
        isVerified: false,
        isActive: true,
      };
      setCounsellors((prev) => [newCounsellor, ...prev]);
      return newCounsellor;
    }

    return null;
  };

  // Update Student Profile & Academic Information
  const updateStudentProfile = (studentId, updates) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, ...updates } : student
      )
    );
  };

  // Update Counsellor Profile & Specializations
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

  // Update Appointment Status: Pending -> Approved | Completed | Cancelled
  const updateAppointmentStatus = (appointmentId, newStatus) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  };

  // Submit Student Feedback & Rating for a Completed appointment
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

  // Admin: Toggle active/inactive state for student or counsellor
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
        registerMemberProfile,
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
