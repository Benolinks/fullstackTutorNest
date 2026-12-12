import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';
import {
  FiSearch,
  FiMapPin,
  FiDollarSign,
  FiClock,
  FiUsers,
  FiRotateCcw,
  FiArrowRight,
  FiHome,
  FiVideo,
  FiLayers,
} from 'react-icons/fi';

const REQUIREMENTS = [
  {
    id: 'req-1',
    subject: 'Mathematics',
    classLevel: 'SS2 / O-Level',
    city: 'Benin City',
    area: 'GRA',
    budget: 35,
    mode: 'Home',
    postedTime: '2 hours ago',
    applicants: 6,
    status: 'Open',
    summary: 'Looking for a patient tutor to cover quadratic equations, trigonometry, and weekly test prep.',
  },
  {
    id: 'req-2',
    subject: 'Physics & Chemistry',
    classLevel: 'Senior Secondary',
    city: 'Benin City',
    area: 'Ugbowo',
    budget: 30,
    mode: 'Home',
    postedTime: '5 hours ago',
    applicants: 9,
    status: 'Open',
    summary: 'Need 3x weekly home sessions to strengthen practical formulas and exam problem solving.',
  },
  {
    id: 'req-3',
    subject: 'English & Phonics',
    classLevel: 'Primary 3',
    city: 'Lagos',
    area: 'Lekki Phase 1',
    budget: 25,
    mode: 'Online',
    postedTime: '1 day ago',
    applicants: 11,
    status: 'Open',
    summary: 'Seeking engaging reading comprehension, spelling, and sentence-building practice.',
  },
  {
    id: 'req-4',
    subject: 'Computer Science & Python',
    classLevel: 'Middle School',
    city: 'Abuja',
    area: 'Wuse II',
    budget: 32,
    mode: 'Both',
    postedTime: '1 day ago',
    applicants: 4,
    status: 'Open',
    summary: 'Beginner-friendly logic, loops, and small coding projects after school hours.',
  },
  {
    id: 'req-5',
    subject: 'Quran & Tajweed',
    classLevel: 'Primary 4',
    city: 'Benin City',
    area: 'Sapele Road',
    budget: 22,
    mode: 'Home',
    postedTime: '2 days ago',
    applicants: 8,
    status: 'Open',
    summary: 'Evening home lessons focused on accurate recitation rules and short surah memorization.',
  },
  {
    id: 'req-6',
    subject: 'Biology',
    classLevel: 'A-Level',
    city: 'Lahore',
    area: 'Gulberg',
    budget: 38,
    mode: 'Online',
    postedTime: '3 days ago',
    applicants: 5,
    status: 'Urgent',
    summary: 'Structured past-paper revision and structured diagram explanations ahead of finals.',
  },
];

const RequirementsBoardPage: React.FC = () => {
  const navigate = useNavigate();

  const [subject, setSubject] = useState('');
  const [city, setCity] = useState('');
  const [maxBudget, setMaxBudget] = useState(40);

  const subjectInputRef = useRef<HTMLInputElement | null>(null);

  const resetFilters = () => {
    setSubject('');
    setCity('');
    setMaxBudget(40);
    subjectInputRef.current?.focus();
  };

  const filteredRequirements = REQUIREMENTS.filter((req) => {
    const matchesSubject =
      !subject.trim() ||
      req.subject.toLowerCase().includes(subject.toLowerCase()) ||
      req.classLevel.toLowerCase().includes(subject.toLowerCase());
    const matchesCity =
      !city.trim() ||
      req.city.toLowerCase().includes(city.toLowerCase()) ||
      req.area.toLowerCase().includes(city.toLowerCase());
    const matchesBudget = req.budget <= maxBudget;

    return matchesSubject && matchesCity && matchesBudget;
  });

  return (

    <PageLayout>
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
          <Header />
      {/*  */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Parent Requests
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Tutor Requirements Board
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Browse <span className="font-bold text-[#1D4ED8]">{filteredRequirements.length}</span>{' '}
            open tutoring requests from parents.
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] text-xs font-semibold border border-blue-200 self-start sm:self-auto cursor-pointer"
        >
          <FiRotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Filter Bar (Subject, City, Budget) */}
      <div className="bg-[#EFF6FF] rounded-[8px] p-4 sm:p-5 border border-blue-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          {/* Subject Filter */}
          <div>
            <label htmlFor="req-subject" className="block text-xs font-semibold mb-1">
              Subject or Class
            </label>
            <div className="relative flex items-center">
              <FiSearch className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
              <input
                ref={subjectInputRef}
                id="req-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Math, Physics, Primary 3"
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              />
            </div>
          </div>

          {/* City / Area Filter */}
          <div>
            <label htmlFor="req-city" className="block text-xs font-semibold mb-1">
              City or Area
            </label>
            <div className="relative flex items-center">
              <FiMapPin className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
              <input
                id="req-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Benin City, GRA, Lagos"
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              />
            </div>
          </div>

          {/* Budget Filter */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1">
              <label htmlFor="req-budget" className="inline-flex items-center gap-1">
                <FiDollarSign className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Max Budget</span>
              </label>
              <span className="text-[#1D4ED8] font-bold">${maxBudget}/hr</span>
            </div>
            <input
              id="req-budget"
              type="range"
              min={15}
              max={40}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Requirements Grid */}
      {filteredRequirements.length === 0 ? (
        <div className="bg-[#EFF6FF] rounded-[8px] p-10 text-center border border-blue-100 space-y-3">
          <p className="font-bold text-base">No requirements match your filters</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRequirements.map((req) => (
            <article
              key={req.id}
              className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Subject + Status Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-[#1F2937]">{req.subject}</h2>
                    <p className="text-xs font-semibold text-[#1E3A8A] inline-flex items-center gap-1 mt-0.5">
                      <FiLayers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      <span>{req.classLevel}</span>
                    </p>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-[8px] text-xs font-bold border shrink-0 ${
                      req.status === 'Urgent'
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#1D4ED8] border-blue-200'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-700 mt-3 leading-relaxed">
                  {req.summary}
                </p>

                {/* Meta Details: Area, Budget, Mode */}
                <div className="mt-4 pt-3 border-t border-blue-200/70 grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-[#FFFFFF] rounded-[8px] p-2 border border-blue-100">
                    <span className="text-gray-500 block text-[11px]">Area</span>
                    <span className="font-bold text-[#1F2937] inline-flex items-center gap-1 truncate">
                      <FiMapPin className="w-3 h-3 text-[#1D4ED8] shrink-0" />
                      <span className="truncate">{req.area}, {req.city}</span>
                    </span>
                  </div>

                  <div className="bg-[#FFFFFF] rounded-[8px] p-2 border border-blue-100">
                    <span className="text-gray-500 block text-[11px]">Budget</span>
                    <span className="font-extrabold text-[#1D4ED8]">${req.budget}/hr</span>
                  </div>

                  <div className="bg-[#FFFFFF] rounded-[8px] p-2 border border-blue-100">
                    <span className="text-gray-500 block text-[11px]">Mode</span>
                    <span className="font-bold text-[#1F2937] inline-flex items-center gap-1">
                      {req.mode === 'Online' ? (
                        <FiVideo className="w-3 h-3 text-[#1D4ED8]" />
                      ) : (
                        <FiHome className="w-3 h-3 text-[#1D4ED8]" />
                      )}
                      <span>{req.mode}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer Row: Posted Time, Applicants & View Details */}
              <div className="mt-4 pt-3 border-t border-blue-200/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1">
                    <FiClock className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>{req.postedTime}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1F2937]">
                    <FiUsers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>{req.applicants} applicants</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/requirements/${req.id}`)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span>View Details</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
    


    </PageLayout>
  );
};

export default RequirementsBoardPage;