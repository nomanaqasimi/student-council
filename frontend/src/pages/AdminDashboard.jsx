import React, { useState, useEffect } from 'react';
import {
  Users,
  HeartHandshake,
  Calendar,
  ShieldCheck,
  Search,
  Trash2,
  BadgeCheck,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatCard } from '../components/portal/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { usePortal } from '../hooks/usePortal';

export const AdminDashboard = () => {
  const {
    students,
    counsellors,
    appointments,
    isLoadingDirectory,
    directoryError,
    refreshAdminDirectory,
    toggleStudentStatus,
    toggleCounsellorVerified,
    toggleCounsellorStatus,
    removeStudent,
    removeCounsellor,
  } = usePortal();

  const [actionFeedback, setActionFeedback] = useState(null);

  useEffect(() => {
    refreshAdminDirectory();
  }, [refreshAdminDirectory]);

  const handleAction = async (fn, successMsg) => {
    setActionFeedback(null);
    try {
      const res = await fn();
      setActionFeedback({
        type: 'success',
        message: res?.message || successMsg,
      });
    } catch (err) {
      setActionFeedback({
        type: 'error',
        message: err.message || 'Action failed.',
      });
    }
  };

  const [activeTab, setActiveTab] = useState('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [aptFilter, setAptFilter] = useState('All');

  const filteredStudents = students.filter(
    (s) =>
      !searchTerm.trim() ||
      (s.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.department || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCounsellors = counsellors.filter(
    (c) =>
      !searchTerm.trim() ||
      (c.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.title || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAppointments =
    aptFilter === 'All'
      ? appointments
      : appointments.filter((a) => a.status === aptFilter);

  const unverifiedCount = counsellors.filter((c) => !c.isVerified).length;

  const tabs = [
    { id: 'students', label: 'Manage Students', icon: Users, badge: students.length },
    {
      id: 'counsellors',
      label: 'Manage Counsellors',
      icon: HeartHandshake,
      badge: unverifiedCount,
    },
    { id: 'appointments', label: 'All Appointments', icon: Calendar },
  ];

  return (
    <DashboardLayout
      title="Administration & Oversight"
      subtitle="Verify campus counsellors, manage student accounts, and monitor portal appointment health."
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={(tab) => {
        setActiveTab(tab);
        setSearchTerm('');
      }}
    >
      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Registered Students"
          value={students.length}
          hint={`${students.filter((s) => s.isActive).length} active accounts`}
          icon={Users}
          tone="sage"
        />
        <StatCard
          label="Campus Counsellors"
          value={counsellors.length}
          hint={`${unverifiedCount} pending verification`}
          icon={HeartHandshake}
          tone="coral"
        />
        <StatCard
          label="Total Appointments"
          value={appointments.length}
          hint={`${appointments.filter((a) => a.status === 'Pending').length} pending`}
          icon={Calendar}
          tone="amber"
        />
        <StatCard
          label="Completed Sessions"
          value={appointments.filter((a) => a.status === 'Completed').length}
          hint="Platform wide"
          icon={ShieldCheck}
          tone="slate"
        />
      </div>

      {/* Directory Sync Status / Error Banner */}
      {(isLoadingDirectory || directoryError) && (
        <div
          className={`mb-5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 ${directoryError
            ? 'bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
            : 'bg-card border-border text-muted'
            }`}
        >
          <span>
            {directoryError || 'Syncing students and counsellors from database...'}
          </span>
          {directoryError && (
            <button
              type="button"
              onClick={refreshAdminDirectory}
              className="text-xs font-semibold text-[#1f6e58] dark:text-sage-400 hover:underline shrink-0"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Action Feedback Banner */}
      {actionFeedback && (
        <div
          className={`mb-5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium ${actionFeedback.type === 'error'
            ? 'bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
            : 'bg-[#f1f7f5] dark:bg-sage-800/40 border-[#bfdacf] dark:border-sage-700 text-[#174638] dark:text-sage-200'
            }`}
        >
          {actionFeedback.message}
        </div>
      )}

      {/* TAB 1: MANAGE STUDENTS */}
      {activeTab === 'students' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-foreground">
              Student Directory ({filteredStudents.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#1f6e58] dark:text-sage-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search students..."
                className="w-full rounded-xl border border-border bg-background text-foreground placeholder:text-muted pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#1f6e58]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted">
                  <th className="py-3 px-5">Student</th>
                  <th className="py-3 px-4">ID &amp; Department</th>
                  <th className="py-3 px-4">Academic Year / GPA</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs sm:text-sm">
                {filteredStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-background/60">
                    <td className="py-3.5 px-5">
                      <p className="font-bold text-foreground">{stu.fullName}</p>
                      <p className="text-xs text-muted">{stu.email}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-foreground">{stu.studentId}</p>
                      <p className="text-xs text-muted">{stu.department}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-foreground">{stu.academicYear}</p>
                      <p className="text-xs text-muted">GPA: {stu.gpa}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge
                        status={
                          stu.status === 'disabled' || stu.isActive === false
                            ? 'Disabled'
                            : 'Active'
                        }
                      />
                    </td>
                    <td className="py-3.5 px-5 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          handleAction(
                            () => toggleStudentStatus(stu.id),
                            'Student status updated.'
                          )
                        }
                        className="px-3 py-1.5 rounded-full border border-border text-xs font-semibold text-foreground hover:bg-background"
                      >
                        {stu.status === 'disabled' || stu.isActive === false
                          ? 'Enable'
                          : 'Disable'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction(
                            () => removeStudent(stu.id),
                            'Student permanently deleted.'
                          )
                        }
                        className="p-1.5 rounded-full text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 inline-flex align-middle"
                        title="Delete student from database"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE COUNSELLORS */}
      {activeTab === 'counsellors' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-foreground">
              Counsellor Roster ({filteredCounsellors.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#1f6e58] dark:text-sage-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search counsellors..."
                className="w-full rounded-xl border border-border bg-background text-foreground placeholder:text-muted pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#1f6e58]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-background border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted">
                  <th className="py-3 px-5">Counsellor</th>
                  <th className="py-3 px-4">Specializations</th>
                  <th className="py-3 px-4">Verification</th>
                  <th className="py-3 px-4">Account</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs sm:text-sm">
                {filteredCounsellors.map((c) => (
                  <tr key={c.id} className="hover:bg-background/60">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-1.5">
                        <p className="font-bold text-foreground">{c.fullName}</p>
                        {c.isVerified && (
                          <BadgeCheck className="w-4 h-4 text-[#1f6e58] dark:text-sage-400" />
                        )}
                      </div>
                      <p className="text-xs text-muted">
                        {c.title} • ★ {c.rating} ({c.reviewCount})
                      </p>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {c.specializations.map((spec) => (
                          <span
                            key={spec}
                            className="px-2 py-0.5 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 text-[#174638] dark:text-sage-200 text-[10px] font-semibold"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.isVerified ? 'Verified' : 'Unverified'} />
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge
                        status={
                          c.status === 'disabled' || c.isActive === false
                            ? 'Disabled'
                            : 'Active'
                        }
                      />
                    </td>
                    <td className="py-3.5 px-5 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleCounsellorVerified(c.id)}
                        className="px-3 py-1.5 rounded-full bg-[#f1f7f5] dark:bg-sage-800/40 text-[#174638] dark:text-sage-200 border border-[#bfdacf] dark:border-sage-700 text-xs font-semibold hover:bg-[#dfede8] dark:hover:bg-sage-800/60"
                      >
                        {c.isVerified ? 'Unverify' : 'Approve'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction(
                            () => toggleCounsellorStatus(c.id),
                            'Counsellor status updated.'
                          )
                        }
                        className="px-3 py-1.5 rounded-full border border-border text-xs font-semibold text-foreground hover:bg-background"
                      >
                        {c.status === 'disabled' || c.isActive === false
                          ? 'Enable'
                          : 'Disable'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAction(
                            () => removeCounsellor(c.id),
                            'Counsellor permanently deleted.'
                          )
                        }
                        className="p-1.5 rounded-full text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 inline-flex align-middle"
                        title="Delete counsellor from database"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ALL APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="bg-card rounded-2xl border border-border shadow-xs overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-foreground">
              Portal-Wide Appointments ({filteredAppointments.length})
            </h2>
            <div className="flex items-center flex-wrap gap-1.5">
              {['All', 'Pending', 'Approved', 'Completed', 'Cancelled'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setAptFilter(status)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${aptFilter === status
                    ? 'bg-[#1f6e58] text-white'
                    : 'bg-background text-muted hover:text-foreground border border-border'
                    }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border">
            {filteredAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div>
                  <p className="font-bold text-foreground">
                    {apt.studentName}{' '}
                    <span className="font-normal text-muted">with</span>{' '}
                    {apt.counsellorName}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {apt.concern} • {apt.date} at {apt.timeSlot} ({apt.mode})
                  </p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;
