import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiBookOpen,
  FiArrowRight,
  FiX,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';

const LEVELS = [
  'All',
  'Primary',
  'Middle',
  'Matric',
  'O/A Levels',
  'FSc',
  'University',
  'Languages',
  'Quran',
];


const SUBJECT_CARDS = [
  {
    id: 'sub-1',
    slug: 'math',
    name: 'Mathematics',
    level: 'O/A Levels',
    tutorsCount: '420+ tutors',
    summary: 'Algebra, calculus, geometry, and exam problem-solving.',
  },
  {
    id: 'sub-2',
    slug: 'physics',
    name: 'Physics',
    level: 'FSc',
    tutorsCount: '240+ tutors',
    summary: 'Mechanics, electricity, waves, and lab concept clarity.',
  },
  {
    id: 'sub-3',
    slug: 'chemistry',
    name: 'Chemistry',
    level: 'Matric',
    tutorsCount: '210+ tutors',
    summary: 'Organic, inorganic, equations, and structured revision.',
  },
  {
    id: 'sub-4',
    slug: 'english',
    name: 'English & Writing',
    level: 'Primary',
    tutorsCount: '380+ tutors',
    summary: 'Reading fluency, grammar, phonics, and essay structure.',
  },
  {
    id: 'sub-5',
    slug: 'biology',
    name: 'Biology',
    level: 'Middle',
    tutorsCount: '195+ tutors',
    summary: 'Cell biology, human systems, and visual study notes.',
  },
  {
    id: 'sub-6',
    slug: 'computer-science',
    name: 'Computer Science',
    level: 'University',
    tutorsCount: '160+ tutors',
    summary: 'Programming fundamentals, algorithms, and coursework help.',
  },
  {
    id: 'sub-7',
    slug: 'arabic-french',
    name: 'Arabic & French',
    level: 'Languages',
    tutorsCount: '135+ tutors',
    summary: 'Speaking practice, vocabulary, and everyday grammar.',
  },
  {
    id: 'sub-8',
    slug: 'quran-tajweed',
    name: 'Quran & Tajweed',
    level: 'Quran',
    tutorsCount: '290+ tutors',
    summary: 'Proper recitation rules, memorization, and pace guidance.',
  },
];

const SubjectsPage: React.FC = () => {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');


  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const filteredSubjects = SUBJECT_CARDS.filter((item) => {
    const matchesLevel = selectedLevel === 'All' || item.level === selectedLevel;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.level.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchesLevel && matchesSearch;
  });

  const handleSelectSubject = (subjectSlug: string) => {
    navigate(`/tutors/${subjectSlug}`);
  };

  return (

    <PageLayout>


  
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header & City Selector */}

      {/*  */}
      <Header/>
      {/*  */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Subjects &amp; Levels
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Browse Tutoring Subjects
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Pick a subject and level to explore tutors in your city.
          </p>
        </div>

        
      </div>

      {/* Search Bar & Level Filter Pills */}
      <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 space-y-4">
        <div className="relative flex items-center">
          <FiSearch className="w-4 h-4 text-[#1D4ED8] absolute left-3.5 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subjects like Math, Physics, Quran, Coding..."
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-3 text-gray-400 hover:text-[#1D4ED8] cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {LEVELS.map((level) => {
            const active = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedLevel(level)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#FFFFFF] text-[#1F2937] border-blue-200 hover:bg-blue-50'
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subjects & Levels Grid */}
      {filteredSubjects.length === 0 ? (
        <div className="bg-[#EFF6FF] rounded-[8px] p-10 text-center border border-blue-100 space-y-3">
          <p className="font-bold text-base">No subjects match your filter</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedLevel('All');
            }}
            className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Search &amp; Level
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSubjects.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectSubject(item.slug)}
              className="group bg-[#EFF6FF] hover:bg-blue-100/70 rounded-[8px] p-4 border border-blue-100 shadow-sm text-left flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] border border-blue-100">
                    <FiBookOpen className="w-4 h-4" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] text-xs font-bold border border-blue-100">
                    {item.level}
                  </span>
                </div>

                <h2 className="font-bold text-base text-[#1F2937] group-hover:text-[#1D4ED8] transition-colors">
                  {item.name}
                </h2>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-200/70 flex items-center justify-between text-xs font-semibold text-[#1E3A8A]">
                <span>{item.tutorsCount}</span>
                <span className="inline-flex items-center gap-1 text-[#1D4ED8]">
                  <span>Explore</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
      </PageLayout>
  );
};

export default SubjectsPage;