import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiMapPin,
  FiCheckCircle,
  FiStar,
  FiHeart,
  FiFilter,
  FiX,
  FiRotateCcw,
  FiGrid,
  FiMap,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiBookOpen,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';

const LEVELS = [
  'All Levels',
  'Primary',
  'Middle',
  'Matric',
  'O/A Levels',
  'FSc',
  'University',
  'Languages',
  'Quran',
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const TUTORS = [
  {
    id: 'tut-101',
    name: 'Dr. Elena Rostova',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Mathematics', 'Calculus', 'Statistics'],
    levels: ['O/A Levels', 'FSc', 'University'],
    city: 'GRA & Central',
    distanceKm: 2.1,
    mode: 'both',
    hourlyFee: 35,
    rating: 4.9,
    reviewsCount: 124,
    gender: 'female',
    experienceYears: 8,
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    headline: 'Structured problem-solving for exams & STEM foundations',
  },
  {
    id: 'tut-102',
    name: 'Marcus Vance',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Physics', 'Chemistry', 'Algebra'],
    levels: ['Middle', 'Matric', 'FSc'],
    city: 'Westwood',
    distanceKm: 3.4,
    mode: 'home',
    hourlyFee: 30,
    rating: 4.8,
    reviewsCount: 98,
    gender: 'male',
    experienceYears: 6,
    availableDays: ['Tue', 'Thu', 'Sat', 'Sun'],
    headline: 'Hands-on home lessons in mechanics, waves, and equations',
  },
  {
    id: 'tut-103',
    name: 'Priya Nair',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['English', 'Creative Writing', 'Grammar'],
    levels: ['Primary', 'Middle', 'O/A Levels'],
    city: 'Oakridge',
    distanceKm: 1.5,
    mode: 'online',
    hourlyFee: 25,
    rating: 5.0,
    reviewsCount: 142,
    gender: 'female',
    experienceYears: 7,
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    headline: 'Confidence in reading comprehension, essays, and expression',
  },
  {
    id: 'tut-104',
    name: 'Daniel Okafor',
    photo: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Computer Science', 'Python', 'Mathematics'],
    levels: ['Middle', 'O/A Levels', 'University'],
    city: 'Eastside',
    distanceKm: 4.8,
    mode: 'both',
    hourlyFee: 32,
    rating: 4.9,
    reviewsCount: 86,
    gender: 'male',
    experienceYears: 5,
    availableDays: ['Wed', 'Fri', 'Sat', 'Sun'],
    headline: 'Practical coding, logic, and exam-ready math clarity',
  },
  {
    id: 'tut-105',
    name: 'Amina Yusuf',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Quran & Tajweed', 'Arabic', 'Islamic Studies'],
    levels: ['Primary', 'Middle', 'Quran', 'Languages'],
    city: 'Northside',
    distanceKm: 2.7,
    mode: 'home',
    hourlyFee: 22,
    rating: 4.9,
    reviewsCount: 112,
    gender: 'female',
    experienceYears: 9,
    availableDays: ['Mon', 'Tue', 'Thu', 'Sat', 'Sun'],
    headline: 'Patient Tajweed recitation, memorization, and Arabic basics',
  },
  {
    id: 'tut-106',
    name: 'Liam Gallagher',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    verified: false,
    subjects: ['French', 'Spanish', 'English'],
    levels: ['Primary', 'Middle', 'Languages', 'University'],
    city: 'Downtown',
    distanceKm: 5.2,
    mode: 'online',
    hourlyFee: 28,
    rating: 4.6,
    reviewsCount: 41,
    gender: 'male',
    experienceYears: 4,
    availableDays: ['Mon', 'Wed', 'Thu', 'Sat'],
    headline: 'Conversational fluency and grammar for beginners & intermediates',
  },
  {
    id: 'tut-107',
    name: 'Hannah Lindqvist',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Biology', 'Chemistry', 'General Science'],
    levels: ['Middle', 'Matric', 'O/A Levels', 'FSc'],
    city: 'GRA & Central',
    distanceKm: 1.9,
    mode: 'both',
    hourlyFee: 34,
    rating: 4.8,
    reviewsCount: 79,
    gender: 'female',
    experienceYears: 6,
    availableDays: ['Tue', 'Wed', 'Fri', 'Sat'],
    headline: 'Visual diagrams and past-paper mastery for science students',
  },
  {
    id: 'tut-108',
    name: 'Tariq Al-Mansoor',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80',
    verified: true,
    subjects: ['Arabic', 'Quran & Tajweed', 'Mathematics'],
    levels: ['Primary', 'Quran', 'Languages', 'Matric'],
    city: 'Westwood',
    distanceKm: 3.9,
    mode: 'home',
    hourlyFee: 26,
    rating: 4.7,
    reviewsCount: 64,
    gender: 'male',
    experienceYears: 7,
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri', 'Sun'],
    headline: 'Structured Quranic reading, Arabic script, and core numeracy',
  },
];

const PER_PAGE = 6;

const FindTutorsPage: React.FC = () => {
  const navigate = useNavigate();

  // Filter states
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('All Levels');
  const [city, setCity] = useState('');
  const [mode, setMode] = useState('all'); // 'all' | 'home' | 'online' | 'both'
  const [maxFee, setMaxFee] = useState(40);
  const [gender, setGender] = useState('all'); // 'all' | 'female' | 'male'
  const [minExp, setMinExp] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  // UI & pagination states
  const [sortBy, setSortBy] = useState('rating'); // 'rating' | 'fee' | 'nearest'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(['tut-101']);
  const [page, setPage] = useState(1);

  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Reset to page 1 whenever any filter or sort changes
  useEffect(() => {
   const set =() => { setPage(1)};
   set();
  }, [subject, level, city, mode, maxFee, gender, minExp, minRating, verifiedOnly, selectedDays, sortBy]);

  // Close mobile filter drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSubject('');
    setLevel('All Levels');
    setCity('');
    setMode('all');
    setMaxFee(40);
    setGender('all');
    setMinExp(0);
    setMinRating(0);
    setVerifiedOnly(false);
    setSelectedDays([]);
    setSortBy('rating');
    setPage(1);
  };

  // Easy-to-read step-by-step filtering
  let results = TUTORS.filter((t) => {
    if (subject.trim()) {
      const q = subject.toLowerCase();
      const hit =
        t.name.toLowerCase().includes(q) ||
        t.headline.toLowerCase().includes(q) ||
        t.subjects.some((s) => s.toLowerCase().includes(q));
      if (!hit) return false;
    }
    if (level !== 'All Levels' && !t.levels.includes(level)) return false;
    if (city.trim() && !t.city.toLowerCase().includes(city.toLowerCase())) return false;
    if (mode !== 'all' && t.mode !== mode && t.mode !== 'both') return false;
    if (t.hourlyFee > maxFee) return false;
    if (gender !== 'all' && t.gender !== gender) return false;
    if (t.experienceYears < minExp) return false;
    if (t.rating < minRating) return false;
    if (verifiedOnly && !t.verified) return false;
    if (!selectedDays.every((d) => t.availableDays.includes(d))) return false;
    return true;
  });

  // Simple sorting
  results = [...results].sort((a, b) => {
    if (sortBy === 'fee') return a.hourlyFee - b.hourlyFee;
    if (sortBy === 'nearest') return a.distanceKm - b.distanceKm;
    return b.rating - a.rating;
  });

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visibleTutors = results.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const renderFilterFields = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1F2937] flex items-center gap-1.5">
          <FiFilter className="w-4 h-4 text-[#1D4ED8]" />
          <span>Filters</span>
        </h2>
        <button
          type="button"
          onClick={clearFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
        >
          <FiRotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="sub-input" className="block text-xs font-semibold mb-1">
          Subject
        </label>
        <div className="relative flex items-center">
          <FiSearch className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
          <input
            id="sub-input"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Math, Physics, Quran..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          />
        </div>
      </div>

      {/* Class / Level */}
      <div>
        <label htmlFor="lvl-select" className="block text-xs font-semibold mb-1">
          Class / Level
        </label>
        <select
          id="lvl-select"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
        >
          {LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>

      {/* City / Area */}
      <div>
        <label htmlFor="city-input" className="block text-xs font-semibold mb-1">
          City / Area
        </label>
        <div className="relative flex items-center">
          <FiMapPin className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
          <input
            id="city-input"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="GRA, Westwood..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
          />
        </div>
      </div>

      {/* Mode */}
      <div>
        <span className="block text-xs font-semibold mb-1.5">Mode</span>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { id: 'all', label: 'Any' },
            { id: 'home', label: 'Home' },
            { id: 'online', label: 'Online' },
            { id: 'both', label: 'Both' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`py-1.5 px-2 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                mode === item.id
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FFFFFF] text-[#1F2937] border-blue-200 hover:bg-blue-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Hourly Fee */}
      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <label htmlFor="fee-range">Max Fee</label>
          <span className="text-[#1D4ED8] font-bold">${maxFee}/hr</span>
        </div>
        <input
          id="fee-range"
          type="range"
          min={15}
          max={40}
          value={maxFee}
          onChange={(e) => setMaxFee(Number(e.target.value))}
          className="w-full accent-[#1D4ED8] cursor-pointer"
        />
      </div>

      {/* Gender & Experience */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="gender-select" className="block text-xs font-semibold mb-1">
            Gender
          </label>
          <select
            id="gender-select"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full px-2 py-2 text-xs bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
          >
            <option value="all">Any</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>

        <div>
          <label htmlFor="exp-select" className="block text-xs font-semibold mb-1">
            Experience
          </label>
          <select
            id="exp-select"
            value={minExp}
            onChange={(e) => setMinExp(Number(e.target.value))}
            className="w-full px-2 py-2 text-xs bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
          >
            <option value={0}>Any</option>
            <option value={3}>3+ yrs</option>
            <option value={5}>5+ yrs</option>
            <option value={8}>8+ yrs</option>
          </select>
        </div>
      </div>

      {/* Rating */}
      <div>
        <label htmlFor="rating-select" className="block text-xs font-semibold mb-1">
          Minimum Rating
        </label>
        <select
          id="rating-select"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
        >
          <option value={0}>All ratings</option>
          <option value={4.5}>4.5+ stars</option>
          <option value={4.8}>4.8+ stars</option>
          <option value={4.9}>4.9+ stars</option>
        </select>
      </div>

      {/* Available Days */}
      <div>
        <span className="block text-xs font-semibold mb-1.5">Available Days</span>
        <div className="flex flex-wrap gap-1.5">
          {DAYS.map((day) => {
            const active = selectedDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`px-2 py-1 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#FFFFFF] text-[#1F2937] border-blue-200 hover:bg-blue-50'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified Only */}
      <label className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#FFFFFF] border border-blue-200 cursor-pointer">
        <span className="text-xs font-semibold flex items-center gap-1.5">
          <FiCheckCircle className="w-4 h-4 text-[#1D4ED8]" />
          <span>Verified Only</span>
        </span>
        <input
          type="checkbox"
          checked={verifiedOnly}
          onChange={(e) => setVerifiedOnly(e.target.checked)}
          className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
        />
      </label>
    </div>
  );

  return (
    <PageLayout>
      <Header />
      <div className="bg-[#FFFFFF] text-[#1F2937] max-w-7xl mx-auto">
      {/* Top Bar: Title, Sort, View Toggle, Filter Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-blue-100">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Find Tutors</h1>
          <p className="text-sm text-gray-600 mt-1">
             <span className="font-bold text-[#1D4ED8]">{results.length}</span> tutors Avaiable 
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8] text-xs font-semibold border border-blue-200 cursor-pointer"
          >
            <FiFilter className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-[#EFF6FF] text-xs font-semibold border border-gray-200 cursor-pointer"
          >
            <FiRotateCcw className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>Clear Filters</span>
          </button>

          <div className="flex items-center gap-1 bg-[#EFF6FF] px-3 py-1.5 rounded-[8px] border border-blue-200">
            <label htmlFor="sort-select" className="text-xs font-semibold text-gray-600">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="rating">Rating</option>
              <option value="fee">Fee (Low to High)</option>
              <option value="nearest">Nearest</option>
            </select>
          </div>

          <div className="inline-flex rounded-[8px] bg-[#EFF6FF] p-1 border border-blue-200">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-semibold cursor-pointer ${
                viewMode === 'grid' ? 'bg-[#1D4ED8] text-white' : 'text-[#1F2937]'
              }`}
            >
              <FiGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-xs font-semibold cursor-pointer ${
                viewMode === 'map' ? 'bg-[#1D4ED8] text-white' : 'text-[#1F2937]'
              }`}
            >
              <FiMap className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Filter Panel */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm">
          {renderFilterFields()}
        </aside>

        {/* Tutor List + Map + Pagination */}
        <div className="lg:col-span-9 space-y-6">
          {viewMode === 'map' && (
            <div className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold flex items-center gap-1.5">
                  <FiMapPin className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Map View Placeholder</span>
                </h2>
                <span className="text-xs font-semibold text-[#1D4ED8]">
                  {results.length} locations
                </span>
              </div>
              <div className="h-48 rounded-[8px] bg-[#FFFFFF] border border-dashed border-blue-300 flex flex-col items-center justify-center text-center p-4">
                <FiMap className="w-7 h-7 text-[#1D4ED8] mb-1.5" />
                <p className="text-sm font-bold">Map preview area</p>
                <p className="text-xs text-gray-500 mt-1">
                  Areas: {results.map((t) => t.city).join(', ') || 'None'}
                </p>
              </div>
            </div>
          )}

          {visibleTutors.length === 0 ? (
            <div className="bg-[#EFF6FF] rounded-[8px] p-10 text-center border border-blue-100">
              <FiBookOpen className="w-8 h-8 text-[#1D4ED8] mx-auto mb-2" />
              <p className="font-bold text-base">No matching tutors found</p>
              <p className="text-xs text-gray-600 mt-1">Try clearing or adjusting your filters.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleTutors.map((tutor) => {
                const isFav = favorites.includes(tutor.id);
                return (
                  <div
                    key={tutor.id}
                    className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={tutor.photo}
                            alt={tutor.name}
                            className="w-14 h-14 rounded-full object-cover border-2 border-[#FFFFFF] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-bold text-base truncate">{tutor.name}</h3>
                              {tutor.verified && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] text-[11px] font-bold shrink-0">
                                  <FiCheckCircle className="w-3 h-3" />
                                  <span>Verified</span>
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 truncate">
                              {tutor.city} • {tutor.distanceKm} km
                            </p>
                            <p className="text-xs text-gray-500">
                              {tutor.experienceYears} yrs exp • {tutor.levels.join(', ')}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(tutor.id)}
                          aria-label="Toggle favorite"
                          className="p-2 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] border border-blue-100 cursor-pointer"
                        >
                          <FiHeart className={`w-4 h-4 ${isFav ? 'fill-[#1D4ED8]' : ''}`} />
                        </button>
                      </div>

                      <p className="text-xs text-gray-700 mt-3">{tutor.headline}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {tutor.subjects.map((sub) => (
                          <span
                            key={sub}
                            className="px-2 py-0.5 rounded-[8px] bg-[#FFFFFF] text-xs font-medium border border-blue-100"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-blue-200/70 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#1E3A8A] capitalize">
                          Mode: {tutor.mode}
                        </span>
                        <span className="inline-flex items-center gap-1 text-gray-600">
                          <FiClock className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          {tutor.availableDays.join(', ')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-blue-200/70">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-base font-extrabold">${tutor.hourlyFee}/hr</span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold">
                          <FiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
                          {tutor.rating.toFixed(1)} ({tutor.reviewsCount})
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/tutors/${tutor.id}`)}
                          className="py-2 px-3 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                          View Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/book-demo/${tutor.id}`)}
                          className="py-2 px-3 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                          Book Demo
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-blue-100">
            <span className="text-xs text-gray-600">
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#EFF6FF] text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-8 h-8 rounded-[8px] text-xs font-bold cursor-pointer ${
                    num === currentPage ? 'bg-[#1D4ED8] text-white' : 'bg-[#EFF6FF]'
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#EFF6FF] text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                <span>Next</span>
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setDrawerOpen(false)} />
          <div
            ref={drawerRef}
            className="relative ml-auto w-80 max-w-[88vw] h-full bg-[#EFF6FF] p-4 shadow-xl z-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-blue-200">
              <span className="text-sm font-bold">Filter Tutors</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-[8px] bg-[#FFFFFF] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            {renderFilterFields()}
          </div>
        </div>
      )}
      </div>
    </PageLayout>
  );
};

export default FindTutorsPage;