import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  BookOpen,
  Briefcase,
  HeartHandshake,
  Brain,
  ArrowRight,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import { CONCERN_CATEGORIES } from '../data/mockData';
import { usePortal } from '../hooks/usePortal';
import { useAuth } from '../hooks/useAuth';
import { CounsellorCard } from '../components/portal/CounsellorCard';
import { BookingModal } from '../components/portal/BookingModal';
import { CounsellorDetailModal } from '../components/portal/CounsellorDetailModal';
import counsellingRoomImg from '../assets/counselling-room.png';

const CONCERN_ICONS = {
  academic: BookOpen,
  career: Briefcase,
  personal: HeartHandshake,
  anxiety: Brain,
};

export const Home = () => {
  const navigate = useNavigate();
  const { counsellors } = usePortal();
  const { demoLogin } = useAuth();

  const [selectedConcern, setSelectedConcern] = useState('All');
  const [bookingCounsellor, setBookingCounsellor] = useState(null);
  const [detailCounsellor, setDetailCounsellor] = useState(null);

  const activeCounsellors = counsellors.filter((c) => c.isActive);
  const filteredCounsellors =
    selectedConcern === 'All'
      ? activeCounsellors.slice(0, 3)
      : activeCounsellors.filter((c) => c.specializations.includes(selectedConcern));

  return (
    <MainLayout>
      {/* 1. AMAHA-INSPIRED CALM HERO SECTION */}
      <section className="bg-[#f4e6dd] border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-stone-200 text-[#1f6e58] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Confidential Campus Mental Health &amp; Career Support</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#2f2f2f] tracking-tight leading-[1.15]">
                Feel Better. Learn Better. <br />
                <span className="text-[#1f6e58]">Grow With Guidance.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed max-w-xl">
                Connect one-on-one with certified college counsellors to navigate academic
                pressure, career decisions, and personal well-being in a safe, stigma-free
                environment.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/counsellors')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm transition-all"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book a Session</span>
                </button>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-stone-50 text-[#2f2f2f] text-xs sm:text-sm font-semibold border border-stone-300 transition-colors"
                >
                  <span>Sign In / Register</span>
                  <ArrowRight className="w-4 h-4 text-[#1f6e58]" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-3 flex flex-wrap items-center gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#1f6e58]" />
                  <span className="font-semibold">100% Confidential</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span className="font-semibold">4.9/5 Student Satisfaction</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1f6e58]" />
                  <span className="font-semibold">Verified Campus Experts</span>
                </div>
              </div>
            </div>

            {/* Right Visual Frame */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 aspect-[16/10]">
                <img
                  src={counsellingRoomImg}
                  alt="Warm and welcoming campus counselling room"
                  className="w-full h-full object-cover"
                />
                {/* TODO: Role Preview - Hidden for now */}

                {/* <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-stone-100 max-w-xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f6e58]">
                    Instant Role Preview
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 mb-2.5">
                    Explore the interactive Student, Counsellor, or Admin portal:
                  </p>
                  <div className="flex items-center gap-1.5"> */}
                {/* <button
                      type="button"
                      onClick={() => {
                        demoLogin('student');
                        navigate('/student');
                      }}
                      className="px-2.5 py-1 rounded-full bg-[#f1f7f5] text-[#174638] text-[11px] font-bold hover:bg-[#dfede8]"
                    >
                      Student
                    </button> */}
                {/* <button
                      type="button"
                      onClick={() => {
                        demoLogin('counsellor');
                        navigate('/counsellor');
                      }}
                      className="px-2.5 py-1 rounded-full bg-[#f1f7f5] text-[#174638] text-[11px] font-bold hover:bg-[#dfede8]"
                    >
                      Counsellor
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        demoLogin('admin');
                        navigate('/admin');
                      }}
                      className="px-2.5 py-1 rounded-full bg-[#fdf1ec] text-[#cb4d26] text-[11px] font-bold hover:bg-[#f9e1d7]"
                    >
                      Admin
                    </button> */}
                {/* </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARE TRIAGE SECTION ("What brings you here today?") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1f6e58]">
            Personalized Support Pathways
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#2f2f2f] tracking-tight">
            What brings you here today?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Select an area to discover campus counsellors specialized in helping students
            through similar challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONCERN_CATEGORIES.map((item) => {
            const Icon = CONCERN_ICONS[item.id] || Sparkles;
            const isSelected = selectedConcern === item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelectedConcern(isSelected ? 'All' : item.label)
                }
                className={`p-5 rounded-2xl border text-left transition-all duration-200 ${isSelected
                    ? 'bg-[#f1f7f5] border-[#1f6e58] shadow-sm ring-2 ring-[#1f6e58]/15'
                    : 'bg-white border-stone-200/80 hover:border-[#bfdacf] hover:shadow-xs'
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${isSelected
                      ? 'bg-[#1f6e58] text-white'
                      : 'bg-[#f4e6dd] text-[#eb6c44]'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#2f2f2f]">{item.label}</h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED COUNSELLORS SECTION */}
      <section className="bg-white border-y border-stone-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1f6e58]">
                Certified Campus Experts
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#2f2f2f] tracking-tight">
                {selectedConcern === 'All'
                  ? 'Meet Our Counsellors'
                  : `Specialists in ${selectedConcern}`}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {selectedConcern !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedConcern('All')}
                  className="text-xs font-semibold text-[#1f6e58] hover:underline"
                >
                  Clear filter
                </button>
              )}
              <Link
                to="/counsellors"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                <span>View All Counsellors</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCounsellors.map((counsellor) => (
              <CounsellorCard
                key={counsellor.id}
                counsellor={counsellor}
                onBook={(c) => setBookingCounsellor(c)}
                onViewProfile={(c) => setDetailCounsellor(c)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (3 STEPS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#f4e6dd] rounded-3xl p-8 sm:p-12 border border-stone-200/60">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1f6e58]">
              Simple, Frictionless Process
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#2f2f2f]">
              Start your guidance journey in 3 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Create Your Student Profile',
                desc: 'Sign up securely with your department & academic goals so your counsellor understands your context.',
              },
              {
                step: '02',
                title: 'Choose Counsellor & Slot',
                desc: 'Filter experts by specialization, language, and session format (Online Video or Campus Room).',
              },
              {
                step: '03',
                title: 'Attend & Track Progress',
                desc: 'Track approval statuses (Pending → Approved → Completed) and share feedback after every session.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-stone-200/70 shadow-xs"
              >
                <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#f1f7f5] text-[#1f6e58] mb-3">
                  Step {item.step}
                </span>
                <h3 className="text-base font-bold text-[#2f2f2f]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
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

export default Home;
