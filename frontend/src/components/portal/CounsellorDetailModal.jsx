import React from 'react';
import { X, Star, Globe, Clock, Video, BadgeCheck, CalendarPlus } from 'lucide-react';
import { usePortal } from '../../hooks/usePortal';

export const CounsellorDetailModal = ({ counsellor, onClose, onBook }) => {
  const { appointments } = usePortal();
  if (!counsellor) return null;

  const reviews = appointments.filter(
    (apt) => apt.counsellorId === counsellor.id && apt.feedback
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#f4e6dd] px-6 py-5 flex items-start justify-between gap-4 border-b border-stone-200/70">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-extrabold text-[#2f2f2f]">
                {counsellor.fullName}
              </h3>
              {counsellor.isVerified && (
                <BadgeCheck className="w-5 h-5 text-[#1f6e58]" />
              )}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#1f6e58] mt-0.5">
              {counsellor.title}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {counsellor.qualifications} • {counsellor.experienceYears} years experience
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
          <div className="flex flex-wrap gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              {counsellor.rating} / 5 ({counsellor.reviewCount} reviews)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-slate-700 font-medium">
              <Globe className="w-3.5 h-3.5 text-[#1f6e58]" />
              {counsellor.languages.join(', ')}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-slate-700 font-medium">
              <Video className="w-3.5 h-3.5 text-[#1f6e58]" />
              {counsellor.sessionModes.join(' / ')}
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              About &amp; Approach
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">{counsellor.bio}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Areas of Specialization
            </h4>
            <div className="flex flex-wrap gap-2">
              {counsellor.specializations.map((spec) => (
                <span
                  key={spec}
                  className="px-3 py-1 rounded-full bg-[#f1f7f5] text-[#174638] text-xs font-semibold border border-[#bfdacf]"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Available Time Slots
            </h4>
            <div className="flex flex-wrap gap-2">
              {counsellor.availableSlots.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 text-xs font-medium text-slate-700"
                >
                  <Clock className="w-3 h-3 text-[#1f6e58]" />
                  {slot}
                </span>
              ))}
            </div>
          </div>

          {/* Student Feedback Reviews */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Recent Student Feedback ({reviews.length})
            </h4>
            {reviews.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                No written reviews posted yet for this counsellor.
              </p>
            ) : (
              <div className="space-y-2.5">
                {reviews.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#faf6f3] border border-stone-200/70 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        Verified Student ({item.concern})
                      </span>
                      <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                        {item.feedback.rating}.0
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      &ldquo;{item.feedback.comment}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-stone-50 border-t border-stone-200/80 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-stone-300 text-xs font-semibold text-slate-700 hover:bg-white transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook(counsellor);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Book Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};
