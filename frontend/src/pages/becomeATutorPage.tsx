import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../componenets/header';
import {
  FiDollarSign,
  FiCalendar,
  FiUsers,
  FiShield,
  FiFileText,
  FiCheckCircle,
  FiArrowRight,
  FiClipboard,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';

const BENEFITS = [
  {
    title: 'Set Your Own Rate & Hours',
    text: 'Choose your hourly fee, subjects, and home or online schedule around your week.',
    icon: <FiDollarSign className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Steady Local & Online Students',
    text: 'Get matched with families looking for 1-on-1 home lessons and demo sessions.',
    icon: <FiUsers className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Flexible Teaching Schedule',
    text: 'Teach weekday evenings or weekends with clear session times.',
    icon: <FiCalendar className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Verified Trust Badge',
    text: 'Stand out to parents with a verified profile that highlights your credentials.',
    icon: <FiShield className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const REQUIRED_DOCS = [
  'Valid government-issued ID or passport',
  'Degree, diploma, or teaching certificate',
  'Recent passport photograph',
  'Proof of residential address or utility bill',
];

const VERIFICATION_STEPS = [
  { step: '1', title: 'Register Account', desc: 'Create your tutor profile and pick your subjects.' },
  { step: '2', title: 'Upload Documents', desc: 'Submit ID, academic proof, and basic details.' },
  { step: '3', title: 'Quick Review', desc: 'Complete profile and credential check.' },
  { step: '4', title: 'Go Live', desc: 'Receive demo requests and start teaching.' },
];

const FEE_OVERVIEW = [
  { label: 'Profile & Demo Listing', value: '$0 / Free', note: 'No upfront signup fee' },
  { label: 'Platform Commission', value: '15% per session', note: 'Only when a session is booked' },
  { label: 'Your Suggested Rate', value: '$20 – $45/hr', note: 'You set your own rate' },
];

export const BecomeATutorPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlanTab, setSelectedPlanTab] = useState<'overview' | 'docs'>('overview');
  const topRef = useRef<HTMLDivElement | null>(null);

  return (


    <PageLayout>


   
    <div ref={topRef} className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Hero / Header */}

      <Header />
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-8 border border-blue-100 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
          Teach With TutorNest
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
          Become a Verified Home Tutor
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl">
          Share your subject expertise in 1-on-1 home and online sessions, set your own schedule, and connect with eager students.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold shadow-sm cursor-pointer"
          >
            <span>Register as Tutor</span>
            <FiArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSelectedPlanTab(selectedPlanTab === 'overview' ? 'docs' : 'overview')}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-sm font-semibold cursor-pointer"
          >
            <FiClipboard className="w-4 h-4" />
            <span>{selectedPlanTab === 'overview' ? 'View Required Docs' : 'View Fee Overview'}</span>
          </button>
        </div>
      </section>

      {/* Tutor Benefits */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Tutor Benefits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BENEFITS.map((item) => (
            <div
              key={item.title}
              className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm space-y-2"
            >
              <div className="w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-bold text-sm sm:text-base">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents & Fee / Commission Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Required Documents */}
        <div
          className={`bg-[#EFF6FF] rounded-[8px] p-5 border shadow-sm space-y-3 ${
            selectedPlanTab === 'docs' ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]' : 'border-blue-100'
          }`}
        >
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FiFileText className="w-5 h-5 text-[#1D4ED8]" />
            <span>Required Documents</span>
          </h2>
          <ul className="space-y-2">
            {REQUIRED_DOCS.map((doc) => (
              <li
                key={doc}
                className="bg-[#FFFFFF] p-3 rounded-[8px] border border-blue-100 text-xs sm:text-sm font-medium flex items-center gap-2.5"
              >
                <FiCheckCircle className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Fee & Commission Overview */}
        <div
          className={`bg-[#EFF6FF] rounded-[8px] p-5 border shadow-sm space-y-3 ${
            selectedPlanTab === 'overview' ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]' : 'border-blue-100'
          }`}
        >
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FiDollarSign className="w-5 h-5 text-[#1D4ED8]" />
            <span>Fee &amp; Commission Overview</span>
          </h2>
          <div className="space-y-2.5">
            {FEE_OVERVIEW.map((row) => (
              <div
                key={row.label}
                className="bg-[#FFFFFF] p-3.5 rounded-[8px] border border-blue-100 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold">{row.label}</p>
                  <p className="text-xs text-gray-500">{row.note}</p>
                </div>
                <span className="text-sm font-extrabold text-[#1D4ED8] shrink-0">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Steps */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-4">
        <h2 className="text-lg font-bold">Verification Steps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {VERIFICATION_STEPS.map((s) => (
            <div
              key={s.step}
              className="bg-[#FFFFFF] rounded-[8px] p-4 border border-blue-100 space-y-1.5"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold">
                {s.step}
              </span>
              <h3 className="text-sm font-bold">{s.title}</h3>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold">Ready to start tutoring?</h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Set up your profile in minutes and start connecting with families.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/register')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer"
        >
          <span>Register as Tutor</span>
          <FiArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
     </PageLayout>
  );
};

export default BecomeATutorPage;