import React, { useState, useEffect, useRef } from 'react';

import { useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiMapPin,
  FiBookOpen,
  FiLayers,
  FiCheckCircle,
  FiStar,
  FiShield,
  FiClock,
  FiAward,
  FiHome,
  FiUsers,
  FiArrowRight,
  FiCalendar,
  FiSliders,
  FiPlayCircle,
  FiHeart,
} from 'react-icons/fi';
import {
  FaCalculator,
  FaFlask,
  FaGlobeAmericas,
  FaLaptopCode,
  FaLanguage,
  FaAtom,
  FaPalette,
  FaMusic,
} from 'react-icons/fa';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';

interface SubjectItem {
  id: string;
  name: string;
  tutorCount: string;
  icon: React.ReactNode;
}

interface TutorItem {
  id: string;
  name: string;
  photo: string;
  qualification: string;
  subjects: string[];
  experience: string;
  fee: string;
  rating: number;
  reviews: number;
  city: string;
}

interface TestimonialItem {
  id: string;
  parentName: string;
  role: string;
  quote: string;
  rating: number;
  subject: string;
}

const POPULAR_SUBJECTS: SubjectItem[] = [
  { id: 'math', name: 'Mathematics', tutorCount: '420+ Tutors', icon: <FaCalculator className="w-5 h-5" /> },
  { id: 'science', name: 'General Science', tutorCount: '315+ Tutors', icon: <FaFlask className="w-5 h-5" /> },
  { id: 'physics', name: 'Physics & Chem', tutorCount: '240+ Tutors', icon: <FaAtom className="w-5 h-5" /> },
  { id: 'english', name: 'English & Lit', tutorCount: '380+ Tutors', icon: <FaLanguage className="w-5 h-5" /> },
  { id: 'coding', name: 'Coding & Tech', tutorCount: '190+ Tutors', icon: <FaLaptopCode className="w-5 h-5" /> },
  { id: 'social', name: 'Social Studies', tutorCount: '165+ Tutors', icon: <FaGlobeAmericas className="w-5 h-5" /> },
  { id: 'arts', name: 'Fine Arts', tutorCount: '110+ Tutors', icon: <FaPalette className="w-5 h-5" /> },
  { id: 'music', name: 'Music & Piano', tutorCount: '95+ Tutors', icon: <FaMusic className="w-5 h-5" /> },
];

const FEATURED_TUTORS: TutorItem[] = [
  {
    id: 't-1',
    name: 'Dr. Elena Rostova',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    qualification: 'M.Sc. Applied Mathematics',
    subjects: ['Mathematics', 'Calculus', 'Statistics'],
    experience: '8 yrs exp',
    fee: '$35/hr',
    rating: 4.9,
    reviews: 124,
    city: 'Downtown & Northside',
  },
  {
    id: 't-2',
    name: 'Marcus Vance',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    qualification: 'B.Eng. Electrical Engineering',
    subjects: ['Physics', 'Chemistry', 'Algebra'],
    experience: '6 yrs exp',
    fee: '$30/hr',
    rating: 4.8,
    reviews: 98,
    city: 'Westwood & Central',
  },
  {
    id: 't-3',
    name: 'Priya Nair',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    qualification: 'M.A. English Literature',
    subjects: ['English', 'Creative Writing', 'Grammar'],
    experience: '7 yrs exp',
    fee: '$28/hr',
    rating: 5.0,
    reviews: 142,
    city: 'Oakridge & Suburbs',
  },
  {
    id: 't-4',
    name: 'Daniel Okafor',
    photo: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=256&q=80',
    qualification: 'B.Sc. Computer Science',
    subjects: ['Python', 'Web Dev', 'Math'],
    experience: '5 yrs exp',
    fee: '$32/hr',
    rating: 4.9,
    reviews: 86,
    city: 'Metro & Eastside',
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    parentName: 'Sarah Jenkins',
    role: 'Mother of 8th Grader',
    quote: 'TutorNest matched us with an incredible math tutor within 24 hours. My son went from dreading algebra to scoring an A this semester.',
    rating: 5,
    subject: 'Mathematics',
  },
  {
    id: 'rev-2',
    parentName: 'David & Claire Lin',
    role: 'Parents of 5th & 10th Graders',
    quote: 'Knowing every educator goes through strict ID and background verification gave us complete peace of mind for in-home sessions.',
    rating: 5,
    subject: 'Science & English',
  },
  {
    id: 'rev-3',
    parentName: 'Amara Mensah',
    role: 'Mother of High School Junior',
    quote: 'The free trial demo class let us see how well the tutor connected with our daughter before committing. Seamless and stress-free.',
    rating: 5,
    subject: 'Physics',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Share Learning Needs',
    description: 'Select the subject, grade level, and your neighborhood to filter verified educators near you.',
    icon: <FiSliders className="w-6 h-6 text-[#1D4ED8]" />,
  },
  {
    step: '02',
    title: 'Book a Free Demo',
    description: 'Compare profiles, qualifications, and parent reviews, then schedule a 1-on-1 trial session at home.',
    icon: <FiCalendar className="w-6 h-6 text-[#1D4ED8]" />,
  },
  {
    step: '03',
    title: 'Learn & Track Progress',
    description: 'Begin personalized home lessons on your schedule with regular milestone updates and flexible plans.',
    icon: <FiAward className="w-6 h-6 text-[#1D4ED8]" />,
  },
];

const WHY_TUTORNEST = [
  {
    title: '100% Background Verified',
    description: 'Multi-step identity, academic credential, and safety checks before any tutor enters your home.',
    icon: <FiShield className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: '1-on-1 Tailored Pacing',
    description: 'Lesson plans adapted specifically to your child’s learning style, school curriculum, and exam goals.',
    icon: <FiHome className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Flexible Scheduling',
    description: 'Weekday evenings or weekend mornings—reschedule easily without losing session credits.',
    icon: <FiClock className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Free Tutor Replacement',
    description: 'Not the right personality fit after your demo? Switch to another top-rated tutor at zero extra cost.',
    icon: <FiHeart className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

export default function Home() {
  const navigate = useNavigate();





  // Search Bar State
  const [subject, setSubject] = useState<string>('');
  const [studentClass, setStudentClass] = useState<string>('');
  const [city, setCity] = useState<string>('');

  // Live Stats Counter State & Ref
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimatedStats, setHasAnimatedStats] = useState<boolean>(false);
  const [counts, setCounts] = useState({
    tutors: 0,
    families: 0,
    sessions: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedStats) {
          setHasAnimatedStats(true);
        }
      },
      { threshold: 0.25 }
    );

    const currentRef = statsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimatedStats]);

  useEffect(() => {
    if (!hasAnimatedStats) return;

    const duration = 1400;
    const frameRate = 30;
    const totalFrames = Math.round(duration / (1000 / frameRate));
    let frame = 0;

    const targets = {
      tutors: 1850,
      families: 6400,
      sessions: 42000,
      satisfaction: 98,
    };

    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        tutors: Math.round(targets.tutors * easeOut),
        families: Math.round(targets.families * easeOut),
        sessions: Math.round(targets.sessions * easeOut),
        satisfaction: Math.round(targets.satisfaction * easeOut),
      });

      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, 1000 / frameRate);

    return () => clearInterval(timer);
  }, [hasAnimatedStats]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (subject.trim()) params.set('subject', subject.trim());
    if (studentClass.trim()) params.set('class', studentClass.trim());
    if (city.trim()) params.set('city', city.trim());
    navigate(`/tutors?${params.toString()}`);
  };

  const handleSubjectClick = (subjectName: string) => {
    navigate(`/tutors?subject=${encodeURIComponent(subjectName)}`);
  };

  const handleBookDemo = (tutorId: string) => {
    navigate(`/book-demo/${tutorId}`);
  };


 
  return (
    <PageLayout>

        {/*  */}
        <Header />
        {/*  */}
      <div className="bg-[#FFFFFF] text-[#1F2937] font-sans antialiased">
        {/* 1. HERO SECTION */}
        <section className="relative bg-gradient-to-b from-[#EFF6FF] to-[#FFFFFF] pt-10 pb-14 px-4 sm:px-6 lg:px-8 border-b border-blue-100">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] bg-[#FFFFFF] border border-blue-200 shadow-sm mb-5">
                <FiCheckCircle className="w-4 h-4 text-[#1D4ED8]" />
                <span className="text-xs sm:text-sm font-medium text-[#1E3A8A]">
                  Trusted by 6,400+ Parents for Safe In-Home Learning
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1F2937] leading-tight">
                Personalized 1-on-1 Home Tutoring That Builds Real Confidence
              </h1>

              <p className="mt-3 text-base sm:text-lg font-medium text-[#1D4ED8]">
                Find the right tutor, right at home
              </p>

              <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Connect with background-verified, subject-specialist educators who come to your doorstep for focused academic support tailored to your child’s pace.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/tutors')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
                >
                  <span>Find a Home Tutor</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/become-a-tutor')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-[#FFFFFF] hover:bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200 font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
                >
                  <FiPlayCircle className="w-4 h-4" />
                  <span>Book a Free Demo Class</span>
                </button>
              </div>
            </div>

            {/* Search Bar Card */}
            <div className="mt-9 max-w-4xl mx-auto bg-[#FFFFFF] rounded-[8px] p-4 sm:p-5 shadow-md border border-blue-100">
              <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Subject Input */}
                <div className="relative">
                  <label htmlFor="search-subject" className="block text-xs font-semibold text-gray-600 mb-1">
                    Subject
                  </label>
                  <div className="relative flex items-center">
                    <FiBookOpen className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <input
                      id="search-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Math, Physics, English"
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#EFF6FF]/60 border border-blue-100 rounded-[8px] text-[#1F2937] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-[#FFFFFF] transition"
                    />
                  </div>
                </div>

                {/* Class / Grade Select */}
                <div className="relative">
                  <label htmlFor="search-class" className="block text-xs font-semibold text-gray-600 mb-1">
                    Class / Grade
                  </label>
                  <div className="relative flex items-center">
                    <FiLayers className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <select
                      id="search-class"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#EFF6FF]/60 border border-blue-100 rounded-[8px] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-[#FFFFFF] transition appearance-none"
                    >
                      <option value="">All Grades</option>
                      <option value="Grade 1-5">Primary (Grade 1–5)</option>
                      <option value="Grade 6-8">Middle School (Grade 6–8)</option>
                      <option value="Grade 9-10">High School (Grade 9–10)</option>
                      <option value="Grade 11-12">Senior Secondary (11–12)</option>
                      <option value="Test Prep">SAT / Exam Prep</option>
                    </select>
                  </div>
                </div>

                {/* City / Neighborhood Input */}
                <div className="relative">
                  <label htmlFor="search-city" className="block text-xs font-semibold text-gray-600 mb-1">
                    City / Area
                  </label>
                  <div className="relative flex items-center">
                    <FiMapPin className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <input
                      id="search-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Enter your city"
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#EFF6FF]/60 border border-blue-100 rounded-[8px] text-[#1F2937] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-[#FFFFFF] transition"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer h-[42px]"
                  >
                    <FiSearch className="w-4 h-4" />
                    <span>Search Tutors</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 2. POPULAR SUBJECTS GRID */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Explore Subjects
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">
                Popular Home Tutoring Subjects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/tutors')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>View all subjects</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {POPULAR_SUBJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSubjectClick(item.name)}
                className="group flex flex-col items-start p-4 sm:p-5 bg-[#FFFFFF] rounded-[8px] border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-[#EFF6FF]/40 transition-all text-left cursor-pointer"
              >
                <div className="w-11 h-11 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white flex items-center justify-center transition-colors mb-3.5">
                  {item.icon}
                </div>
                <h3 className="font-bold text-sm sm:text-base text-[#1F2937] group-hover:text-[#1D4ED8] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{item.tutorCount}</p>
              </button>
            ))}
          </div>
        </section>

        {/* 3. FEATURED VERIFIED TUTORS */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#EFF6FF]/60 border-y border-blue-100">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Top Educators Near You
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">
                  Featured Verified Tutors
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/tutors')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors self-start sm:self-auto cursor-pointer"
              >
                <span>Browse all tutors</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FEATURED_TUTORS.map((tutor) => (
                <div
                  key={tutor.id}
                  className="bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    {/* Top Profile Row */}
                    <div className="flex items-center gap-3.5">
                      <img
                        src={tutor.photo}
                        alt={tutor.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-[#EFF6FF] shrink-0"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-base text-[#1F2937] truncate">
                            {tutor.name}
                          </h3>
                          <FiCheckCircle
                            className="w-4 h-4 text-[#1D4ED8] shrink-0"
                            title="Verified Tutor"
                          />
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">
                          {tutor.qualification}
                        </p>
                        <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-[8px] bg-[#EFF6FF] text-[#1E3A8A] text-[11px] font-semibold">
                          <span>Verified</span>
                        </div>
                      </div>
                    </div>

                    {/* Subjects Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tutor.subjects.map((subj) => (
                        <span
                          key={subj}
                          className="px-2.5 py-1 text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] rounded-[8px]"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>

                    {/* Location & Experience */}
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1 truncate">
                        <FiMapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="truncate">{tutor.city}</span>
                      </span>
                      <span className="font-medium shrink-0 ml-2">{tutor.experience}</span>
                    </div>
                  </div>

                  {/* Fee, Rating & Action */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-3.5">
                      <div>
                        <span className="text-xs text-gray-500 block">Hourly Fee</span>
                        <span className="text-base font-extrabold text-[#1F2937]">
                          {tutor.fee}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="inline-flex items-center gap-1 text-sm font-bold text-[#1F2937]">
                          <FiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
                          <span>{tutor.rating.toFixed(1)}</span>
                        </div>
                        <span className="block text-[11px] text-gray-500">
                          ({tutor.reviews} reviews)
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookDemo(tutor.id)}
                      className="w-full py-2.5 px-4 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Book Demo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 3-STEP HOW IT WORKS */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Simple Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">
              How TutorNest Works
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              From finding a local specialist to starting your first living-room lesson in three straightforward steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-[#FFFFFF] rounded-[8px] p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-[8px] bg-[#EFF6FF] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-extrabold text-blue-100 select-none">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#1F2937] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. WHY TUTORNEST HIGHLIGHTS */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#EFF6FF]/50 border-y border-blue-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                The TutorNest Standard
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">
                Why Parents Choose TutorNest
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_TUTORNEST.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-100 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-[8px] bg-[#EFF6FF] flex items-center justify-center mb-3.5">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-base text-[#1F2937] mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LIVE STATS COUNTERS */}
        <section
          ref={statsRef}
          className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
        >
          <div className="bg-[#EFF6FF] rounded-[8px] p-6 sm:p-10 border border-blue-100 shadow-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] mb-2 shadow-sm">
                  <FiShield className="w-5 h-5" />
                </div>
                <p className="text-2xl sm:text-4xl font-extrabold text-[#1E3A8A]">
                  {counts.tutors.toLocaleString()}+
                </p>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mt-1">
                  Verified Home Tutors
                </p>
              </div>

              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] mb-2 shadow-sm">
                  <FiUsers className="w-5 h-5" />
                </div>
                <p className="text-2xl sm:text-4xl font-extrabold text-[#1E3A8A]">
                  {counts.families.toLocaleString()}+
                </p>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mt-1">
                  Happy Families
                </p>
              </div>

              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] mb-2 shadow-sm">
                  <FiBookOpen className="w-5 h-5" />
                </div>
                <p className="text-2xl sm:text-4xl font-extrabold text-[#1E3A8A]">
                  {counts.sessions.toLocaleString()}+
                </p>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mt-1">
                  1-on-1 Sessions Completed
                </p>
              </div>

              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] mb-2 shadow-sm">
                  <FiAward className="w-5 h-5" />
                </div>
                <p className="text-2xl sm:text-4xl font-extrabold text-[#1E3A8A]">
                  {counts.satisfaction}%
                </p>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mt-1">
                  Parent Satisfaction Rate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PARENT TESTIMONIALS */}
        <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Parent Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">
              Trusted in Homes Across Your City
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-[8px] p-6 border border-gray-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <FiStar
                          key={idx}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8]">
                      {item.subject}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-gray-100">
                  <p className="font-bold text-sm text-[#1F2937]">
                    {item.parentName}
                  </p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. CTA BANNER */}
        <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="bg-[#1D4ED8] rounded-[8px] p-7 sm:p-12 text-center text-white shadow-md">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Give Your Child Personalized Support?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
              Book a no-obligation free demo session at home today and experience the difference of 1-on-1 mentorship.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/tutors')}
                className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-[#FFFFFF] hover:bg-[#EFF6FF] text-[#1D4ED8] font-bold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
              >
                Book Your Free Demo
              </button>
              <button
                type="button"
                onClick={() => navigate('/become-a-tutor')}
                className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-[#1E3A8A] hover:bg-blue-950 text-white font-semibold text-sm sm:text-base border border-blue-400/30 transition-colors cursor-pointer"
              >
                Apply as a Tutor
              </button>
            </div>
          </div>
        </section>

        {/* 9. FOOTER */}
        <footer className="bg-[#1E3A8A] text-blue-100 pt-12 pb-8 px-4 sm:px-6 lg:px-8 mt-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-blue-800">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 text-white font-extrabold text-xl">
                  <FiHome className="w-5 h-5 text-blue-300" />
                  <span>TutorNest</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm text-blue-200 leading-relaxed">
                  Find the right tutor, right at home. Connecting families with verified educators for personalized 1-on-1 academic growth.
                </p>
              </div>

              {/* For Parents */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
                  For Parents
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/tutors')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Find a Home Tutor
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/how-it-works')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      How It Works
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/safety')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Safety & Verification
                    </button>
                  </li>
                </ul>
              </div>

              {/* For Tutors */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
                  For Educators
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/become-a-tutor')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Join as a Tutor
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/tutor-guidelines')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Teaching Standards
                    </button>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
                  Support
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Help Center & Contact
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/privacy')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('/terms')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-300 gap-2">
              <p>© {new Date().getFullYear()} TutorNest. All rights reserved.</p>
              <p>Safe, verified 1-on-1 home tutoring.</p>
            </div>
          </div>
        </footer>
      </div>
    </PageLayout>
  );
}