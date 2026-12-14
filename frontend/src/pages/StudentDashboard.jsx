import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  UserCheck,
  BookOpen,
  Star,
  Plus,
  XCircle,
  MessageSquarePlus,
  Save,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatCard } from '../components/portal/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { CounsellorCard } from '../components/portal/CounsellorCard';
import { BookingModal } from '../components/portal/BookingModal';
import { CounsellorDetailModal } from '../components/portal/CounsellorDetailModal';
import { FeedbackModal } from '../components/portal/FeedbackModal';
import { useAuth } from '../hooks/useAuth';
import { usePortal } from '../hooks/usePortal';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const {
    students,
    counsellors,
    appointments,
    updateStudentProfile,
    updateAppointmentStatus,
  } = usePortal();

  const studentProfile =
    students.find((s) => s.id === user?.id || s.email === user?.email) || user;

  const [activeTab, setActiveTab] = useState('appointments');
  const [statusFilter, setStatusFilter] = useState('All');
  const [bookingCounsellor, setBookingCounsellor] = useState(null);
  const [detailCounsellor, setDetailCounsellor] = useState(null);
  const [feedbackApt, setFeedbackApt] = useState(null);

  const [profileForm, setProfileForm] = useState({
    fullName: studentProfile?.fullName || '',
    studentId: studentProfile?.studentId || '',
    department: studentProfile?.department || '',
    academicYear: studentProfile?.academicYear || '',
    gpa: studentProfile?.gpa || '',
    phone: studentProfile?.phone || '',
    preferredMode: studentProfile?.preferredMode || 'Online Video',
    academicGoals: studentProfile?.academicGoals || '',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const myAppointments = appointments.filter(
    (a) =>
      a.studentId === studentProfile?.id ||
      a.studentEmail?.toLowerCase() === studentProfile?.email?.toLowerCase()
  );

  const filteredAppointments =
    statusFilter === 'All'
      ? myAppointments
      : myAppointments.filter((a) => a.status === statusFilter);

  const pendingCount = myAppointments.filter((a) => a.status === 'Pending').length;
  const approvedCount = myAppointments.filter((a) => a.status === 'Approved').length;
  const completedCount = myAppointments.filter((a) => a.status === 'Completed').length;

  const activeCounsellors = counsellors.filter((c) => c.isActive);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateStudentProfile(studentProfile.id, profileForm);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const tabs = [
    {
      id: 'appointments',
      label: 'My Appointments',
      icon: Calendar,
      badge: pendingCount + approvedCount,
    },
    { id: 'book', label: 'Book Counselling', icon: Plus },
    { id: 'profile', label: 'Profile & Academic Info', icon: BookOpen },
  ];

  return (
    <DashboardLayout
      title={`Welcome, ${studentProfile?.fullName?.split(' ')[0] || 'Student'}`}
      subtitle={`${studentProfile?.department || 'Student'} • ${
        studentProfile?.academicYear || 'Academic Portal'
      }`}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      headerActions={
        <button
          type="button"
          onClick={() => setActiveTab('book')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Book Session</span>
        </button>
      }
    >
      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Sessions"
          value={myAppointments.length}
          hint="All scheduled records"
          icon={Calendar}
          tone="slate"
        />
        <StatCard
          label="Pending Approval"
          value={pendingCount}
          hint="Awaiting counsellor review"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Approved Upcoming"
          value={approvedCount}
          hint="Confirmed sessions"
          icon={UserCheck}
          tone="sage"
        />
        <StatCard
          label="Completed"
          value={completedCount}
          hint="Feedback eligible"
          icon={CheckCircle2}
          tone="coral"
        />
      </div>

      {/* TAB 1: MY APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-foreground">
              Counselling Appointments
            </h2>

            <div className="flex items-center flex-wrap gap-1.5">
              {['All', 'Pending', 'Approved', 'Completed', 'Cancelled'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    statusFilter === status
                      ? 'bg-[#1f6e58] text-white'
                      : 'bg-background text-muted hover:text-foreground border border-border'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-foreground">
                No appointments found under &ldquo;{statusFilter}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="px-5 py-2 rounded-full bg-[#eb6c44] text-white text-xs font-bold uppercase tracking-wider"
              >
                Schedule a Session
              </button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-background/60 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center flex-wrap gap-2.5">
                      <span className="text-sm font-bold text-foreground">
                        {apt.counsellorName}
                      </span>
                      <StatusBadge status={apt.status} />
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-background border border-border text-muted font-medium">
                        {apt.concern}
                      </span>
                    </div>

                    <p className="text-xs text-muted">
                      {apt.counsellorTitle} • <strong className="text-foreground">{apt.date}</strong> at{' '}
                      <strong className="text-foreground">{apt.timeSlot}</strong> • {apt.mode}
                    </p>

                    {apt.notes && (
                      <p className="text-xs text-muted italic">
                        &ldquo;{apt.notes}&rdquo;
                      </p>
                    )}

                    {apt.feedback && (
                      <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200/80 dark:border-amber-700/50 text-xs text-amber-900 dark:text-amber-200">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                        <span>
                          <strong>Your Rating ({apt.feedback.rating}/5):</strong>{' '}
                          {apt.feedback.comment}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {(apt.status === 'Pending' || apt.status === 'Approved') && (
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}

                    {apt.status === 'Completed' && !apt.feedback && (
                      <button
                        type="button"
                        onClick={() => setFeedbackApt(apt)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1f6e58] hover:bg-[#174638] text-white text-xs font-semibold transition-colors"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" />
                        <span>Leave Feedback</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BOOK COUNSELLING */}
      {activeTab === 'book' && (
        <div className="space-y-4">
          <div className="bg-[#f4e6dd] dark:bg-card rounded-2xl p-5 border border-border">
            <h2 className="text-base font-bold text-foreground">
              Choose a Verified Campus Counsellor
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Select a counsellor below to inspect their profile or schedule a confidential
              session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCounsellors.map((c) => (
              <CounsellorCard
                key={c.id}
                counsellor={c}
                onBook={(counsellor) => setBookingCounsellor(counsellor)}
                onViewProfile={(counsellor) => setDetailCounsellor(counsellor)}
              />
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: STUDENT PROFILE & ACADEMIC INFO */}
      {activeTab === 'profile' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs p-6 sm:p-8 max-w-3xl">
          <div className="mb-6">
            <h2 className="text-lg font-extrabold text-foreground">
              Student Profile &amp; Academic Information
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Keep your academic details current so counsellors can tailor guidance to your
              coursework and career stage.
            </p>
          </div>

          {profileSaved && (
            <div className="mb-5 p-3 rounded-xl bg-[#f1f7f5] dark:bg-sage-800/40 border border-[#bfdacf] dark:border-sage-700 text-[#174638] dark:text-sage-200 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1f6e58] dark:text-sage-400" />
              <span>Student profile and academic information updated successfully.</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, fullName: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Student Roll / ID
                </label>
                <input
                  type="text"
                  value={profileForm.studentId}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, studentId: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Department / Major
                </label>
                <input
                  type="text"
                  value={profileForm.department}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, department: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Academic Year &amp; Semester
                </label>
                <input
                  type="text"
                  value={profileForm.academicYear}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, academicYear: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Current GPA / Standing
                </label>
                <input
                  type="text"
                  value={profileForm.gpa}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, gpa: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Preferred Counselling Mode
                </label>
                <select
                  value={profileForm.preferredMode}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, preferredMode: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                >
                  <option value="Online Video">Online Video</option>
                  <option value="In-Person (Campus Room)">In-Person (Campus Room)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Academic &amp; Career Goals
              </label>
              <textarea
                rows={3}
                value={profileForm.academicGoals}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, academicGoals: e.target.value })
                }
                placeholder="Share your target career goals, upcoming exams, or focus areas..."
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-[#1f6e58]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Academic Profile</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modals */}
      <BookingModal
        counsellor={bookingCounsellor}
        onClose={() => setBookingCounsellor(null)}
        onBooked={() => setActiveTab('appointments')}
      />
      <CounsellorDetailModal
        counsellor={detailCounsellor}
        onClose={() => setDetailCounsellor(null)}
        onBook={(c) => setBookingCounsellor(c)}
      />
      <FeedbackModal
        appointment={feedbackApt}
        onClose={() => setFeedbackApt(null)}
      />
    </DashboardLayout>
  );
};

export default StudentDashboard;
