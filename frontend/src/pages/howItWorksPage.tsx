import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiUserCheck,
  FiSend,
  FiDollarSign,
  FiShield,
  FiLock,
  FiHome,
  FiPhoneCall,
  FiArrowRight,
  FiCheckCircle,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';

const PARENT_STEPS = [
  {
    step: '01',
    title: 'Search & Filter Tutors',
    description: 'Pick your child’s subject, class level, neighborhood, and preferred home or online schedule.',
    icon: <FiSearch className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    step: '02',
    title: 'Book a Demo Class',
    description: 'Schedule a trial session to check teaching style, patience, and rapport before committing.',
    icon: <FiCalendar className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    step: '03',
    title: 'Start Lessons & Track Growth',
    description: 'Set regular 1-on-1 sessions at home and follow steady academic progress week by week.',
    icon: <FiTrendingUp className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const TUTOR_STEPS = [
  {
    step: '01',
    title: 'Create Profile & Get Verified',
    description: 'Add your subjects, teaching levels, experience, and verification details to build parent trust.',
    icon: <FiUserCheck className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    step: '02',
    title: 'Respond to Requests & Demos',
    description: 'Browse open parent requirements or accept demo invites that match your availability and area.',
    icon: <FiSend className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    step: '03',
    title: 'Deliver Sessions & Earn',
    description: 'Run focused 1-on-1 classes, share session updates, and manage consistent tutoring earnings.',
    icon: <FiDollarSign className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const SAFETY_TIPS = [
  {
    title: 'Verified Profiles First',
    description: 'Check tutor verification badges, qualifications, and parent reviews before booking home visits.',
    icon: <FiShield className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Private Contact Until Confirmed',
    description: 'Keep personal phone numbers and exact home addresses private until a booking is confirmed.',
    icon: <FiLock className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Shared Family Spaces',
    description: 'Hold in-home sessions in an open living room or study area where a parent or guardian is present.',
    icon: <FiHome className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Clear Schedules & Check-Ins',
    description: 'Confirm session times in advance and review progress notes regularly with your tutor.',
    icon: <FiPhoneCall className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const HowItWorksPage: React.FC = () => {
  const navigate = useNavigate();

  const [activeGuide, setActiveGuide] = useState<'both' | 'parents' | 'tutors'>('both');
  const [highlightedTip, setHighlightedTip] = useState<number>(0);

  const topRef = useRef<HTMLDivElement | null>(null);

  const handleSelectGuide = (guide: 'both' | 'parents' | 'tutors') => {
    setActiveGuide(guide);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (

    <PageLayout>


   
    <div ref={topRef} className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-8">
      {/* Header & Audience Filter */}

      <Header />
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Simple &amp; Transparent
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            How TutorNest Works
          </h1>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Clear steps for parents finding a home tutor, educators sharing their expertise, and safe home learning.
          </p>
        </div>

        <div className="inline-flex rounded-[8px] bg-[#EFF6FF] p-1 border border-blue-200 self-start md:self-auto">
          {(
            [
              { id: 'both', label: 'All Guides' },
              { id: 'parents', label: 'For Parents' },
              { id: 'tutors', label: 'For Tutors' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectGuide(tab.id)}
              className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer ${
                activeGuide === tab.id
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#1F2937] hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Step-by-Step Guide for Parents */}
      {(activeGuide === 'both' || activeGuide === 'parents') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Parents Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
                How Parents Find a Tutor
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/tutors')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
            >
              <span>Find Tutors</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PARENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100">
                      {item.icon}
                    </span>
                    <span className="text-xl font-extrabold text-[#1D4ED8]/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step-by-Step Guide for Tutors */}
      {(activeGuide === 'both' || activeGuide === 'tutors') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Tutors Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
                How Tutors Teach &amp; Grow
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/requirements')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
            >
              <span>View Requests</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TUTOR_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100">
                      {item.icon}
                    </span>
                    <span className="text-xl font-extrabold text-[#1D4ED8]/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Safety Tips for Home Tuition */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-6 border border-blue-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Home Tuition Safety
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
              Safety Tips for In-Home Lessons
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] bg-[#FFFFFF] px-3 py-1.5 rounded-[8px] border border-blue-100 self-start sm:self-auto">
            <FiCheckCircle className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>Click a tip to highlight</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SAFETY_TIPS.map((tip, index) => {
            const selected = highlightedTip === index;
            return (
              <button
                key={tip.title}
                type="button"
                onClick={() => setHighlightedTip(index)}
                className={`p-4 rounded-[8px] text-left border transition-colors cursor-pointer flex items-start gap-3 ${
                  selected
                    ? 'bg-[#FFFFFF] border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                    : 'bg-[#FFFFFF]/80 border-blue-100 hover:bg-[#FFFFFF]'
                }`}
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#EFF6FF] shrink-0 mt-0.5">
                  {tip.icon}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">{tip.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Quick Action */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#1F2937]">
            Ready to get started with TutorNest?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Browse verified tutors or explore open learning requests right away.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => navigate('/tutors')}
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Find a Tutor
          </button>
          <button
            type="button"
            onClick={() => navigate('/subjectsPage')}
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Browse Subjects
          </button>
        </div>
      </section>
    </div>
     </PageLayout>
  );
};

export default HowItWorksPage;