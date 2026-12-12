import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiCheckCircle,
  FiStar,
  FiHeart,
  FiFlag,
  FiCalendar,
  FiMessageSquare,
  FiLock,
  FiMapPin,
  FiClock,
  FiPlayCircle,
  FiAward,
  FiBookOpen,
  FiX,
  FiUser,
  FiSend,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';

const TUTOR_PROFILE = {
  slug: 'dr-elena-rostova',
  name: 'Dr. Elena Rostova',
  photo:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
  verified: true,
  headline: 'Patient 1-on-1 STEM & Exam Prep Specialist for Home & Online Learners',
  rating: 4.9,
  reviewsCount: 124,
  demoFee: 'Free Demo',
  about:
    'I help students build strong problem-solving habits, step-by-step exam confidence, and clear core concepts without cramming. Each session adapts to your child’s pace and school curriculum.',
  qualifications: [
    'M.Sc. in Applied Mathematics — University of Lagos',
    'B.Sc. (Hons) Mathematics & Statistics',
    'Certified Classroom & 1-on-1 Home Educator (8 years experience)',
  ],
  subjectsAndLevels: [
    { subject: 'Mathematics', level: 'Primary, Middle & O/A Levels', fee: '$35/hr' },
    { subject: 'Further Math & Calculus', level: 'O/A Levels & University', fee: '$40/hr' },
    { subject: 'Statistics & Data Basics', level: 'Secondary & University', fee: '$35/hr' },
  ],
  areasCovered: ['GRA', 'Sapele Road', 'Ugbowo', 'Evbuotubu', 'Online (Live Video)'],
  availability: [
    { day: 'Mon', slots: ['4:00 PM', '5:30 PM'] },
    { day: 'Tue', slots: ['4:30 PM', '6:00 PM'] },
    { day: 'Wed', slots: ['4:00 PM', '5:30 PM'] },
    { day: 'Thu', slots: ['5:00 PM'] },
    { day: 'Sat', slots: ['10:00 AM', '12:00 PM', '2:30 PM'] },
  ],
  ratingBreakdown: [
    { stars: 5, percent: 88 },
    { stars: 4, percent: 9 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 0 },
  ],
  reviews: [
    {
      id: 'rev-1',
      parent: 'Mrs. Folake Adeyemi',
      date: '2 weeks ago',
      rating: 5,
      comment:
        'Clear explanations and great rapport with my SS2 son. His confidence in algebra and trigonometry improved right away.',
    },
    {
      id: 'rev-2',
      parent: 'Mr. Chinedu Okafor',
      date: '1 month ago',
      rating: 5,
      comment:
        'Punctual, well-prepared for every home visit, and sends short weekly progress notes after sessions.',
    },
  ],
  similarTutors: [
    {
      slug: 'marcus-vance',
      name: 'Marcus Vance',
      photo:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
      subject: 'Physics & Chemistry',
      fee: '$30/hr',
      rating: 4.8,
    },
    {
      slug: 'priya-nair',
      name: 'Priya Nair',
      photo:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
      subject: 'English & Writing',
      fee: '$25/hr',
      rating: 5.0,
    },
    {
      slug: 'daniel-okafor',
      name: 'Daniel Okafor',
      photo:
        'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=256&q=80',
      subject: 'Coding & Math',
      fee: '$32/hr',
      rating: 4.9,
    },
  ],
};

const TutorProfilePage: React.FC = () => {
  const navigate = useNavigate();

  // UI & interaction states
  const [activeTab, setActiveTab] = useState<'about' | 'qualifications' | 'subjects' | 'areas'>('about');
  const [favorite, setFavorite] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('Mon • 4:00 PM');

  // Demo booking modal state
  const [bookingOpen, setBookingOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [bookingSubject, setBookingSubject] = useState('Mathematics');
  const [preferredDateTime, setPreferredDateTime] = useState('2026-12-10 16:00');
  const [bookingNote, setBookingNote] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Report modal state
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Incorrect profile info');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const modalBoxRef = useRef<HTMLDivElement | null>(null);

  // Close open modals on Escape key
  useEffect(() => {
    if (!bookingOpen && !reportOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingOpen(false);
        setReportOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [bookingOpen, reportOpen]);

  const openDemoWithSlot = (slotLabel?: string) => {
    if (slotLabel) {
      setSelectedSlot(slotLabel);
      setPreferredDateTime(slotLabel);
    }
    setBookingSubmitted(false);
    setBookingOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSubmitted(true);
  };

  return (

    <PageLayout>


  
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Top Profile Header Card */}
      
      {/*=========  */}
      <Header />
      {/*=========  */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-6 border border-blue-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <img
              src={TUTOR_PROFILE.photo}
              alt={TUTOR_PROFILE.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-[#FFFFFF] shrink-0"
            />

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold">{TUTOR_PROFILE.name}</h1>
                {TUTOR_PROFILE.verified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] text-xs font-bold border border-blue-200">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                    <span>Verified Tutor</span>
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-700 mt-1">{TUTOR_PROFILE.headline}</p>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1 font-bold">
                  <FiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>{TUTOR_PROFILE.rating.toFixed(1)}</span>
                  <span className="text-gray-500 font-normal">
                    ({TUTOR_PROFILE.reviewsCount} reviews)
                  </span>
                </span>
                <span className="px-2.5 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] font-semibold border border-blue-100">
                  {TUTOR_PROFILE.demoFee}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons: Favorite, Report, Book Demo, Message */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFavorite((prev) => !prev)}
              aria-label="Toggle favorite"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <FiHeart className={`w-4 h-4 ${favorite ? 'fill-[#1D4ED8]' : ''}`} />
              <span>{favorite ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setReportSubmitted(false);
                setReportOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-gray-700 border border-gray-200 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <FiFlag className="w-4 h-4 text-gray-600" />
              <span>Report</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/messages')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <FiMessageSquare className="w-4 h-4" />
              <span>Message</span>
            </button>

            <button
              type="button"
              onClick={() => openDemoWithSlot()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
            >
              <FiCalendar className="w-4 h-4" />
              <span>Book Demo Class</span>
            </button>
          </div>
        </div>

        {/* Privacy Notice: Phone & Exact Address Hidden Until Booking Confirmed */}
        <div className="mt-4 pt-3.5 border-t border-blue-200/80 flex items-center gap-2 text-xs text-gray-700">
          <FiLock className="w-4 h-4 text-[#1D4ED8] shrink-0" />
          <span>
            For your privacy and safety, phone number and exact home address remain hidden until a booking is confirmed.
          </span>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Tabs, Intro Video, Reviews */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section Tabs Card */}
          <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm">
            <div className="flex flex-wrap gap-2 pb-4 border-b border-blue-200/80">
              {[
                { id: 'about', label: 'About' },
                { id: 'qualifications', label: 'Qualifications & Experience' },
                { id: 'subjects', label: 'Subjects & Levels' },
                { id: 'areas', label: 'Areas Covered' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(tab.id as 'about' | 'qualifications' | 'subjects' | 'areas')
                  }
                  className={`px-3.5 py-2 rounded-[8px] text-xs sm:text-sm font-semibold cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#FFFFFF] text-[#1F2937] hover:bg-blue-50 border border-blue-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="pt-4 text-sm text-gray-700">
              {activeTab === 'about' && (
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-[#1F2937]">About {TUTOR_PROFILE.name}</h2>
                  <p className="leading-relaxed">{TUTOR_PROFILE.about}</p>
                </div>
              )}

              {activeTab === 'qualifications' && (
                <div className="space-y-2.5">
                  <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-1.5">
                    <FiAward className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Qualifications &amp; Experience</span>
                  </h2>
                  <ul className="space-y-2">
                    {TUTOR_PROFILE.qualifications.map((q) => (
                      <li
                        key={q}
                        className="p-3 rounded-[8px] bg-[#FFFFFF] border border-blue-100 text-xs sm:text-sm font-medium"
                      >
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'subjects' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-1.5">
                      <FiBookOpen className="w-4 h-4 text-[#1D4ED8]" />
                      <span>Subjects, Levels &amp; Fees</span>
                    </h2>
                    <span className="text-xs font-bold text-[#1D4ED8]">
                      Trial: {TUTOR_PROFILE.demoFee}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {TUTOR_PROFILE.subjectsAndLevels.map((item) => (
                      <div
                        key={item.subject}
                        className="p-3 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                      >
                        <div>
                          <p className="font-bold text-sm text-[#1F2937]">{item.subject}</p>
                          <p className="text-xs text-gray-500">{item.level}</p>
                        </div>
                        <span className="text-sm font-extrabold text-[#1D4ED8]">{item.fee}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'areas' && (
                <div className="space-y-2.5">
                  <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-1.5">
                    <FiMapPin className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Areas Covered</span>
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {TUTOR_PROFILE.areasCovered.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-blue-100 text-xs font-semibold text-[#1F2937]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Intro Video Placeholder */}
          <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm">
            <h2 className="text-base font-bold mb-3 flex items-center gap-1.5">
              <FiPlayCircle className="w-4 h-4 text-[#1D4ED8]" />
              <span>Intro Video Preview</span>
            </h2>
            <div className="h-52 rounded-[8px] bg-[#FFFFFF] border border-dashed border-blue-300 flex flex-col items-center justify-center text-center p-4">
              <FiPlayCircle className="w-10 h-10 text-[#1D4ED8] mb-2" />
              <p className="text-sm font-bold">1-Minute Tutor Introduction Video</p>
              <p className="text-xs text-gray-500 mt-1">
                Video player placeholder — teaching approach &amp; sample lesson walkthrough
              </p>
            </div>
          </section>

          {/* Rating Breakdown & Parent Reviews */}
          <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-5">
            <h2 className="text-base font-bold">Rating Breakdown &amp; Parent Reviews</h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FFFFFF] p-4 rounded-[8px] border border-blue-100">
              <div className="sm:col-span-4 text-center">
                <p className="text-3xl font-extrabold text-[#1F2937]">
                  {TUTOR_PROFILE.rating.toFixed(1)}
                </p>
                <div className="flex items-center justify-center gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <FiStar key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-500">{TUTOR_PROFILE.reviewsCount} reviews</p>
              </div>

              <div className="sm:col-span-8 space-y-1.5">
                {TUTOR_PROFILE.ratingBreakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2 text-xs">
                    <span className="w-10 font-semibold">{row.stars}★</span>
                    <div className="flex-1 h-2 rounded-full bg-blue-100 overflow-hidden">
                      <div
                        className="h-full bg-[#1D4ED8]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-gray-600">{row.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {TUTOR_PROFILE.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-[#FFFFFF] rounded-[8px] p-4 border border-blue-100 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-sm text-[#1F2937]">{rev.parent}</span>
                    <span className="text-gray-400">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <FiStar key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (4 cols): Availability Slots & Similar Tutors */}
        <div className="lg:col-span-4 space-y-6">
          {/* Availability Calendar / Slots */}
          <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold flex items-center gap-1.5">
                <FiClock className="w-4 h-4 text-[#1D4ED8]" />
                <span>Weekly Availability</span>
              </h2>
              <span className="text-xs font-semibold text-[#1D4ED8]">{TUTOR_PROFILE.demoFee}</span>
            </div>

            <div className="space-y-3">
              {TUTOR_PROFILE.availability.map((dayItem) => (
                <div key={dayItem.day} className="bg-[#FFFFFF] p-3 rounded-[8px] border border-blue-100">
                  <p className="text-xs font-bold text-[#1F2937] mb-2">{dayItem.day}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dayItem.slots.map((slot) => {
                      const fullLabel = `${dayItem.day} • ${slot}`;
                      const isSelected = selectedSlot === fullLabel;
                      return (
                        <button
                          key={fullLabel}
                          type="button"
                          onClick={() => openDemoWithSlot(fullLabel)}
                          className={`px-2.5 py-1 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-[#EFF6FF] text-[#1F2937] border-blue-200 hover:bg-blue-100'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Similar Tutors */}
          <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3">
            <h2 className="text-base font-bold">Similar Tutors</h2>
            <div className="space-y-2.5">
              {TUTOR_PROFILE.similarTutors.map((sim) => (
                <div
                  key={sim.slug}
                  className="bg-[#FFFFFF] p-3 rounded-[8px] border border-blue-100 flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={sim.photo}
                      alt={sim.name}
                      className="w-11 h-11 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{sim.name}</p>
                      <p className="text-xs text-gray-500 truncate">{sim.subject}</p>
                      <p className="text-xs font-bold text-[#1D4ED8]">
                        {sim.fee} • ★ {sim.rating.toFixed(1)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/tutors/${sim.slug}`)}
                    className="px-2.5 py-1.5 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Demo Booking Modal */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book Demo Class"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setBookingOpen(false)}
          />
          <div
            ref={modalBoxRef}
            className="relative w-full max-w-md bg-[#FFFFFF] text-[#1F2937] rounded-[8px] p-5 sm:p-6 border border-blue-200 shadow-xl z-10"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold">Book Demo Class</h2>
                <p className="text-xs text-gray-500">with {TUTOR_PROFILE.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Close booking modal"
                className="p-1.5 rounded-[8px] bg-[#EFF6FF] text-[#1F2937] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="py-5 text-center space-y-3">
                <FiCheckCircle className="w-10 h-10 text-[#1D4ED8] mx-auto" />
                <p className="font-bold text-base">Demo Request Prepared</p>
                <p className="text-xs text-gray-600">
                  Student: <strong>{studentName || 'Student'}</strong> • Subject:{' '}
                  <strong>{bookingSubject}</strong> • Slot: <strong>{preferredDateTime}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label htmlFor="demo-student" className="block text-xs font-semibold mb-1">
                    Student / Child Name
                  </label>
                  <div className="relative flex items-center">
                    <FiUser className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <input
                      id="demo-student"
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter student name"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-subject" className="block text-xs font-semibold mb-1">
                    Subject
                  </label>
                  <select
                    id="demo-subject"
                    value={bookingSubject}
                    onChange={(e) => setBookingSubject(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  >
                    {TUTOR_PROFILE.subjectsAndLevels.map((s) => (
                      <option key={s.subject} value={s.subject}>
                        {s.subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-datetime" className="block text-xs font-semibold mb-1">
                    Preferred Date &amp; Time
                  </label>
                  <input
                    id="demo-datetime"
                    type="text"
                    required
                    value={preferredDateTime}
                    onChange={(e) => setPreferredDateTime(e.target.value)}
                    placeholder="e.g. Mon • 4:00 PM or 2026-12-10 16:00"
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  />
                </div>

                <div>
                  <label htmlFor="demo-note" className="block text-xs font-semibold mb-1">
                    Note for Tutor
                  </label>
                  <textarea
                    id="demo-note"
                    rows={2}
                    value={bookingNote}
                    onChange={(e) => setBookingNote(e.target.value)}
                    placeholder="Grade level, goals, or home/online preference..."
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer"
                >
                  Confirm Demo Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Report Tutor Modal */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Report Tutor"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setReportOpen(false)}
          />
          <div
            ref={modalBoxRef}
            className="relative w-full max-w-md bg-[#FFFFFF] text-[#1F2937] rounded-[8px] p-5 sm:p-6 border border-blue-200 shadow-xl z-10"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold">Report Profile</h2>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Close report modal"
                className="p-1.5 rounded-[8px] bg-[#EFF6FF] text-[#1F2937] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {reportSubmitted ? (
              <div className="py-5 text-center space-y-3">
                <FiCheckCircle className="w-10 h-10 text-[#1D4ED8] mx-auto" />
                <p className="font-bold text-base">Report Noted</p>
                <p className="text-xs text-gray-600">Reason: {reportReason}</p>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label htmlFor="report-reason" className="block text-xs font-semibold mb-1">
                    Reason
                  </label>
                  <select
                    id="report-reason"
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  >
                    <option value="Incorrect profile info">Incorrect profile info</option>
                    <option value="Scheduling or fee mismatch">Scheduling or fee mismatch</option>
                    <option value="Safety or conduct concern">Safety or conduct concern</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="report-details" className="block text-xs font-semibold mb-1">
                    Details
                  </label>
                  <textarea
                    id="report-details"
                    rows={3}
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder="Share helpful details..."
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer"
                >
                  <FiSend className="w-4 h-4" />
                  <span>Submit Report</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
      </PageLayout>
  );
};

export default TutorProfilePage;