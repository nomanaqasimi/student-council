import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import { CONCERN_CATEGORIES } from '../data/mockData';
import { usePortal } from '../hooks/usePortal';
import { CounsellorCard } from '../components/portal/CounsellorCard';
import { BookingModal } from '../components/portal/BookingModal';
import { CounsellorDetailModal } from '../components/portal/CounsellorDetailModal';

export const Counsellors = () => {
  const {
    counsellors,
    isLoadingDirectory,
    directoryError,
    refreshCounsellors,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedMode, setSelectedMode] = useState('All');

  const [bookingCounsellor, setBookingCounsellor] = useState(null);
  const [detailCounsellor, setDetailCounsellor] = useState(null);

  const activeCounsellors = counsellors.filter((c) => c.isActive);

  const allLanguages = useMemo(() => {
    const set = new Set();
    activeCounsellors.forEach((c) => (c.languages || []).forEach((l) => set.add(l)));
    return ['All', ...Array.from(set)];
  }, [activeCounsellors]);

  const filtered = activeCounsellors.filter((c) => {
    const matchesSearch =
      !searchQuery.trim() ||
      (c.fullName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.bio || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpec =
      selectedSpec === 'All' || (c.specializations || []).includes(selectedSpec);

    const matchesLang =
      selectedLanguage === 'All' || (c.languages || []).includes(selectedLanguage);

    const matchesMode =
      selectedMode === 'All' ||
      (c.sessionModes || []).some((m) =>
        selectedMode === 'Online'
          ? m.toLowerCase().includes('online')
          : m.toLowerCase().includes('in-person')
      );

    return matchesSearch && matchesSpec && matchesLang && matchesMode;
  });

  return (
    <MainLayout>
      {/* Header Banner */}
      <section className="bg-[#f4e6dd] dark:bg-card border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1f6e58] dark:text-sage-400">
            Counsellor Directory
          </p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">
            Find the Right Campus Counsellor
          </h1>
          <p className="mt-2 text-sm text-muted max-w-2xl">
            Filter verified psychologists, academic advisors, and career mentors by concern
            area, preferred language, and session format.
          </p>

          {/* Filter Bar */}
          <div className="mt-6 bg-card p-4 rounded-2xl border border-border shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#1f6e58] dark:text-sage-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or expertise..."
                className="w-full rounded-xl border border-border bg-background pl-10 pr-3.5 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-[#1f6e58]"
              />
            </div>

            <select
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              className="rounded-xl border border-border px-3.5 py-2 text-sm text-foreground bg-card focus:outline-none focus:border-[#1f6e58]"
            >
              <option value="All">All Specializations</option>
              {CONCERN_CATEGORIES.map((c) => (
                <option key={c.id} value={c.label}>
                  {c.label}
                </option>
              ))}
            </select>

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="rounded-xl border border-border px-3.5 py-2 text-sm text-foreground bg-card focus:outline-none focus:border-[#1f6e58]"
            >
              {allLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All Languages' : lang}
                </option>
              ))}
            </select>

            <select
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              className="rounded-xl border border-border px-3.5 py-2 text-sm text-foreground bg-card focus:outline-none focus:border-[#1f6e58]"
            >
              <option value="All">Online &amp; In-Person</option>
              <option value="Online">Online Video</option>
              <option value="In-Person">In-Person Campus</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {directoryError && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700/50 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>{directoryError} Showing cached sample counsellors.</span>
            <button
              type="button"
              onClick={refreshCounsellors}
              className="font-semibold text-[#1f6e58] dark:text-sage-400 hover:underline shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-muted">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <SlidersHorizontal className="w-4 h-4 text-[#1f6e58] dark:text-sage-400" />
            {isLoadingDirectory ? (
              <span>Syncing counsellors from server...</span>
            ) : (
              <>
                Showing <strong className="text-foreground">{filtered.length}</strong> available counsellor(s)
              </>
            )}
          </span>

          {(searchQuery ||
            selectedSpec !== 'All' ||
            selectedLanguage !== 'All' ||
            selectedMode !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSpec('All');
                  setSelectedLanguage('All');
                  setSelectedMode('All');
                }}
                className="font-semibold text-[#1f6e58] dark:text-sage-400 hover:underline"
              >
                Reset filters
              </button>
            )}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-card rounded-3xl border border-border p-12 text-center space-y-2">
            <p className="text-base font-bold text-foreground">
              No counsellors match those filters
            </p>
            <p className="text-xs sm:text-sm text-muted">
              Try clearing your specialization or language filter to view more experts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <CounsellorCard
                key={c.id}
                counsellor={c}
                onBook={(counsellor) => setBookingCounsellor(counsellor)}
                onViewProfile={(counsellor) => setDetailCounsellor(counsellor)}
              />
            ))}
          </div>
        )}
      </section>

      <BookingModal
        counsellor={bookingCounsellor}
        onClose={() => setBookingCounsellor(null)}
      />
      <CounsellorDetailModal
        counsellor={detailCounsellor}
        onClose={() => setDetailCounsellor(null)}
        onBook={(c) => setBookingCounsellor(c)}
      />
    </MainLayout>
  );
};

export default Counsellors;
