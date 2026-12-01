import React from 'react';
import { GraduationCap, HeartHandshake, Check } from 'lucide-react';

/**
 * RoleSelector
 * Public registration allows ONLY 'student' and 'counsellor' roles.
 * Admin registration is intentionally excluded from public UI.
 */
export const RoleSelector = ({ selectedRole = 'student', onSelectRole }) => {
  const roles = [
    {
      id: 'student',
      title: 'Student',
      subtitle: 'Seek guidance & sessions',
      icon: GraduationCap,
    },
    {
      id: 'counsellor',
      title: 'Counsellor',
      subtitle: 'Mentor & support students',
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-medium text-slate-600">
          Join as <span className="text-[#eb6c44]">*</span>
        </label>
        <span className="text-[11px] text-slate-400">Student or Counsellor</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onSelectRole(role.id)}
              aria-pressed={isSelected}
              className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2d6a56]/20 ${
                isSelected
                  ? 'border-[#2d6a56] bg-[#f1f7f5] text-[#174638] shadow-xs'
                  : 'border-slate-300/80 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50/70'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#2d6a56] text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold leading-tight truncate">
                  {role.title}
                </div>
                <div className="text-[10px] text-slate-500 truncate mt-0.5">
                  {role.subtitle}
                </div>
              </div>

              {isSelected && (
                <span className="w-4 h-4 rounded-full bg-[#2d6a56] text-white flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
