import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Star,
  UserCog,
  Check,
  XCircle,
  Save,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatCard } from '../components/portal/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { CONCERN_CATEGORIES } from '../data/mockData';
import { useAuth } from '../hooks/useAuth';
import { usePortal } from '../hooks/usePortal';

export const CounsellorDashboard = () => {
  const { user } = useAuth();
  const {
    counsellors,
    appointments,
    updateAppointmentStatus,
    updateCounsellorProfile,
  } = usePortal();

  const counsellorProfile =
    counsellors.find((c) => c.id === user?.id || c.email === user?.email) || user;

  const [activeTab, setActiveTab] = useState('requests');
  const [statusFilter, setStatusFilter] = useState('All');
  const [savedBanner, setSavedBanner] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: counsellorProfile?.fullName || '',
    title: counsellorProfile?.title || '',
    qualifications: counsellorProfile?.qualifications || '',
    experienceYears: counsellorProfile?.experienceYears || 1,
    bio: counsellorProfile?.bio || '',
    specializations: counsellorProfile?.specializations || [],
    languages: (counsellorProfile?.languages || []).join(', '),
    availableSlots: (counsellorProfile?.availableSlots || []).join(', '),
  });

  const myAppointments = appointments.filter(
    (a) =>
      a.counsellorId === counsellorProfile?.id ||
      a.counsellorName === counsellorProfile?.fullName
  );

  const filteredRequests =
    statusFilter === 'All'
      ? myAppointments
      : myAppointments.filter((a) => a.status === statusFilter);

  const pendingCount = myAppointments.filter((a) => a.status === 'Pending').length;
  const approvedCount = myAppointments.filter((a) => a.status === 'Approved').length;
  const completedCount = myAppointments.filter((a) => a.status === 'Completed').length;
  const reviews = myAppointments.filter((a) => a.feedback);

  const toggleSpec = (label) => {
    setProfileForm((prev) => {
      const exists = prev.specializations.includes(label);
      return {
        ...prev,
        specializations: exists
          ? prev.specializations.filter((s) => s !== label)
          : [...prev.specializations, label],
      };
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateCounsellorProfile(counsellorProfile.id, {
      fullName: profileForm.fullName,
      title: profileForm.title,
      qualifications: profileForm.qualifications,
      experienceYears: Number(profileForm.experienceYears) || 1,
      bio: profileForm.bio,
      specializations: profileForm.specializations,
      languages: profileForm.languages
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      availableSlots: profileForm.availableSlots
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const tabs = [
    {
      id: 'requests',
      label: 'Manage Requests',
      icon: Calendar,
      badge: pendingCount,
    },
    {
      id: 'feedback',
      label: 'Student Feedback & Ratings',
      icon: Star,
      badge: reviews.length,
    },
    { id: 'profile', label: 'Profile & Specialization', icon: UserCog },
  ];

  return (
    <DashboardLayout
      title={counsellorProfile?.fullName || 'Counsellor Workspace'}
      subtitle={counsellorProfile?.title || 'Campus Guidance Counsellor'}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Pending Requests"
          value={pendingCount}
          hint="Need your approval"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Approved Upcoming"
          value={approvedCount}
          hint="Scheduled sessions"
          icon={Calendar}
          tone="sage"
        />
        <StatCard
          label="Completed Sessions"
          value={completedCount}
          hint="Sessions wrapped up"
          icon={CheckCircle2}
          tone="slate"
        />
        <StatCard
          label="Student Rating"
          value={`${counsellorProfile?.rating || 5.0} ★`}
          hint={`${counsellorProfile?.reviewCount || 0} student reviews`}
          icon={Star}
          tone="coral"
        />
      </div>

      {/* TAB 1: MANAGE REQUESTS */}
      {activeTab === 'requests' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-foreground">
              Student Session Requests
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

          <div className="px-5 py-3 bg-amber-50/70 dark:bg-amber-900/25 border-b border-amber-200/70 dark:border-amber-700/40 text-xs text-amber-900 dark:text-amber-200">
            Session approval actions are currently disabled until appointment backend integration is complete. All incoming requests remain <strong>Pending</strong>.
          </div>

          {filteredRequests.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted">
              No appointment requests under &ldquo;{statusFilter}&rdquo;.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredRequests.map((apt) => (
                <div
                  key={apt.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-background/60 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center flex-wrap gap-2.5">
                      <span className="text-sm font-bold text-foreground">
                        {apt.studentName}
                      </span>
                      <StatusBadge status={apt.status} />
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 text-[#174638] dark:text-sage-200 font-medium">
                        {apt.concern}
                      </span>
                    </div>

                    <p className="text-xs text-muted">
                      {apt.studentDepartment} • <strong className="text-foreground">{apt.date}</strong> at{' '}
                      <strong className="text-foreground">{apt.timeSlot}</strong> • {apt.mode}
                    </p>

                    {apt.notes && (
                      <p className="text-xs text-muted bg-background px-3 py-2 rounded-lg border border-border">
                        <strong className="text-foreground">Student Note:</strong> {apt.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center flex-wrap gap-2 shrink-0">
                    {apt.status === 'Pending' && (
                      <>
                        <button
                          type="button"
                          disabled
                          title="Approval disabled until appointment backend is integrated"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-background border border-border text-muted text-xs font-semibold cursor-not-allowed opacity-70"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          disabled
                          title="Action disabled until appointment backend is integrated"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-xs font-semibold text-muted cursor-not-allowed opacity-70"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      </>
                    )}

                    {apt.status === 'Approved' && (
                      <>
                        <button
                          type="button"
                          disabled
                          title="Action disabled until appointment backend is integrated"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-background border border-border text-muted text-xs font-bold uppercase tracking-wider cursor-not-allowed opacity-70"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Completed</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STUDENT FEEDBACK & RATINGS */}
      {activeTab === 'feedback' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs p-6 space-y-4">
          <h2 className="text-base font-bold text-foreground">
            Student Feedback &amp; Session Ratings ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-muted">
              No feedback submitted yet. Once sessions are marked Completed, students can
              submit reviews.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-background border border-border space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">
                      {item.studentName} • {item.concern}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700/50 text-amber-800 dark:text-amber-300 text-xs font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      {item.feedback.rating}.0
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    &ldquo;{item.feedback.comment}&rdquo;
                  </p>
                  <p className="text-[11px] text-muted/80">Session date: {item.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: COUNSELLOR PROFILE & SPECIALIZATION */}
      {activeTab === 'profile' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs p-6 sm:p-8 max-w-3xl">
          <div className="mb-6">
            <h2 className="text-lg font-extrabold text-foreground">
              Counsellor Profile &amp; Specialization
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Update your credentials, specializations, and available slots visible to
              students in the directory.
            </p>
          </div>

          {savedBanner && (
            <div className="mb-5 p-3 rounded-xl bg-[#f1f7f5] dark:bg-sage-800/40 border border-[#bfdacf] dark:border-sage-700 text-[#174638] dark:text-sage-200 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1f6e58] dark:text-sage-400" />
              <span>Counsellor profile and specializations updated.</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Display Name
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
                  Professional Title
                </label>
                <input
                  type="text"
                  value={profileForm.title}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Qualifications
                </label>
                <input
                  type="text"
                  value={profileForm.qualifications}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, qualifications: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  min="0"
                  value={profileForm.experienceYears}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, experienceYears: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-2">
                Areas of Specialization
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CONCERN_CATEGORIES.map((cat) => {
                  const checked = profileForm.specializations.includes(cat.label);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleSpec(cat.label)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-semibold text-left transition-colors ${
                        checked
                          ? 'bg-[#f1f7f5] dark:bg-sage-800/40 border-[#1f6e58] text-[#174638] dark:text-sage-200'
                          : 'bg-background border-border text-muted hover:text-foreground'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Languages (comma-separated)
                </label>
                <input
                  type="text"
                  value={profileForm.languages}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, languages: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Available Time Slots (comma-separated)
                </label>
                <input
                  type="text"
                  value={profileForm.availableSlots}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availableSlots: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Counsellor Bio
              </label>
              <textarea
                rows={3}
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, bio: e.target.value })
                }
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-[#1f6e58]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Counsellor Profile</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CounsellorDashboard;
