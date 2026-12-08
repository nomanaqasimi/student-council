import React from 'react';
import { Star, Globe, Video, BadgeCheck, CalendarPlus, Eye } from 'lucide-react';

export const CounsellorCard = ({ counsellor, onBook, onViewProfile }) => {
  const initials = counsellor.fullName
    .replace(/^(Dr\.|Prof\.)\s+/i, '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-[#bfdacf] transition-all duration-200 flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2d6a56] to-[#174638] text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-xs">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="text-base font-bold text-[#2f2f2f] truncate">
                {counsellor.fullName}
              </h3>
              {counsellor.isVerified ? (
                <BadgeCheck
                  className="w-4 h-4 text-[#1f6e58] shrink-0"
                  title="Verified Campus Counsellor"
                />
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-semibold">
                  New
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-[#1f6e58] mt-0.5">
              {counsellor.title}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              {counsellor.qualifications} • {counsellor.experienceYears} yrs exp.
            </p>
          </div>
        </div>

        {/* Rating & Languages */}
        <div className="mt-4 flex items-center flex-wrap gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200/70">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            {counsellor.rating} ({counsellor.reviewCount})
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Globe className="w-3.5 h-3.5 text-[#1f6e58]" />
            {counsellor.languages.join(', ')}
          </span>
        </div>

        {/* Bio */}
        <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
          {counsellor.bio}
        </p>

        {/* Specialization Tags */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {counsellor.specializations.map((spec) => (
            <span
              key={spec}
              className="px-2.5 py-1 rounded-full bg-[#f1f7f5] text-[#174638] text-[11px] font-medium border border-[#dfede8]"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-1 text-[11px] text-slate-500">
          <Video className="w-3.5 h-3.5 text-[#1f6e58]" />
          <span className="truncate">{counsellor.sessionModes[0]}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onViewProfile && (
            <button
              type="button"
              onClick={() => onViewProfile(counsellor)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-stone-200 text-xs font-semibold text-slate-700 hover:bg-stone-50 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onBook(counsellor)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Book</span>
          </button>
        </div>
      </div>
    </div>
  );
};
