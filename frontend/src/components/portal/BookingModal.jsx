import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Calendar, Clock, Video, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CONCERN_CATEGORIES } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';
import { usePortal } from '../../hooks/usePortal';

export const BookingModal = ({ counsellor, onClose, onBooked }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, demoLogin } = useAuth();
  const { bookAppointment } = usePortal();

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [concern, setConcern] = useState(
    counsellor?.specializations?.[0] || CONCERN_CATEGORIES[0].label
  );
  const [mode, setMode] = useState(counsellor?.sessionModes?.[0] || 'Online Video');
  const [date, setDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState(counsellor?.availableSlots?.[0] || '10:00 AM');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookedApt, setBookedApt] = useState(null);

  if (!counsellor) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    setError('');

    if (!date) {
      setError('Please select a preferred appointment date.');
      return;
    }

    let studentAccount = user;
    if (!isAuthenticated) {
      // Allow seamless demo sign-in as a Student or redirect to login
      studentAccount = demoLogin('student');
    } else if (user.role !== 'student') {
      setError('Only student accounts can book counselling appointments. Switch to a Student account to test booking.');
      return;
    }

    const created = bookAppointment({
      student: studentAccount,
      counsellor,
      concern,
      mode,
      date,
      timeSlot,
      notes,
    });

    setBookedApt(created);
    if (onBooked) onBooked(created);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-stone-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#f4e6dd] px-6 py-4 flex items-center justify-between border-b border-stone-200/70">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f6e58]">
              Schedule Confidential Session
            </p>
            <h3 className="text-lg font-extrabold text-[#2f2f2f]">
              {counsellor.fullName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/80 text-slate-600 hover:bg-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookedApt ? (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#f1f7f5] text-[#1f6e58] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-extrabold text-[#2f2f2f]">
              Appointment Request Sent!
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your session with <strong>{bookedApt.counsellorName}</strong> on{' '}
              <strong>{bookedApt.date}</strong> at <strong>{bookedApt.timeSlot}</strong> is
              currently marked as <span className="font-semibold text-amber-700">Pending</span>{' '}
              awaiting counsellor approval.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/student');
                }}
                className="px-6 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider"
              >
                View in Student Dashboard
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="p-6 overflow-y-auto space-y-4">
            {!isAuthenticated && (
              <div className="p-3 rounded-xl bg-[#f1f7f5] border border-[#bfdacf] text-xs text-[#174638]">
                Not signed in yet — confirming will automatically create/open your demo{' '}
                <strong>Student</strong> session so you can track this appointment.
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            {/* Concern Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Primary Focus Area
              </label>
              <select
                value={concern}
                onChange={(e) => setConcern(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#1f6e58]"
              >
                {CONCERN_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.label}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Session Mode */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Session Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {counsellor.sessionModes.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      mode === m
                        ? 'border-[#1f6e58] bg-[#f1f7f5] text-[#174638]'
                        : 'border-stone-200 text-slate-600 hover:border-stone-300'
                    }`}
                  >
                    <Video className="w-4 h-4 shrink-0 text-[#1f6e58]" />
                    <span className="truncate">{m}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#1f6e58]" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#1f6e58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  <Clock className="w-3.5 h-3.5 inline mr-1 text-[#1f6e58]" />
                  Available Time Slot
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#1f6e58]"
                >
                  {counsellor.availableSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Confidential Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Confidential Context (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly share what you'd like to discuss (academic, career, or personal well-being)..."
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1f6e58]"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#1f6e58] shrink-0" />
              <span>Your session notes are private between you and your counsellor.</span>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
