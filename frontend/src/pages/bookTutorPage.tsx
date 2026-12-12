import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';
import {
  FiCalendar,
  FiClock,
  FiLock,
  FiSend,
  FiCheckCircle,
  FiRotateCcw,
  FiUser,
} from 'react-icons/fi';

const TUTORS = [
  { id: 'tut-101', name: 'Dr. Elena Rostova — Math & Calculus ($35/hr)' },
  { id: 'tut-102', name: 'Marcus Vance — Physics & Chemistry ($30/hr)' },
  { id: 'tut-103', name: 'Priya Nair — English & Writing ($25/hr)' },
  { id: 'tut-104', name: 'Daniel Okafor — Computer Science & Math ($32/hr)' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const BookTutorPage: React.FC = () => {
  const navigate = useNavigate();

  // Form fields (useState)
  const [requesterName, setRequesterName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [studentNameAndClass, setStudentNameAndClass] = useState('');
  const [selectedTutor, setSelectedTutor] = useState(TUTORS[0].name);
  const [subject, setSubject] = useState('Mathematics');
  const [bookingType, setBookingType] = useState<'Demo Class' | 'Monthly Plan'>('Demo Class');
  const [teachingMode, setTeachingMode] = useState<'Home' | 'Online' | 'Both'>('Home');
  const [preferredDays, setPreferredDays] = useState<string[]>(['Mon', 'Wed']);
  const [timeSlot, setTimeSlot] = useState('4:00 PM – 5:30 PM');
  const [budgetNote, setBudgetNote] = useState('');
  const [proposedTime, setProposedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleDay = (day: string) => {
    setPreferredDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setRequesterName('');
    setContactInfo('');
    setStudentNameAndClass('');
    setSelectedTutor(TUTORS[0].name);
    setSubject('Mathematics');
    setBookingType('Demo Class');
    setTeachingMode('Home');
    setPreferredDays(['Mon', 'Wed']);
    setTimeSlot('4:00 PM – 5:30 PM');
    setBudgetNote('');
    setProposedTime('');
    setNotes('');
    setSubmitted(false);
  };

  return (

     <PageLayout>

    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Header />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Open to Visitors &amp; Families
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Book a Tutor / Booking Request
          </h1>
          <p className="text-sm text-gray-600 mt-0.5">
            Request a demo class or monthly tutoring plan with a TutorNest educator.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/tutors')}
          className="px-4 py-2 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold self-start sm:self-auto cursor-pointer"
        >
          Browse All Tutors
        </button>
      </div>

      {/* Safety Notice */}
      <div className="bg-[#EFF6FF] border border-blue-200 rounded-[8px] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-[#1F2937]">
        <FiLock className="w-4 h-4 text-[#1D4ED8] shrink-0" />
        <span>
          <strong>Safety Notice:</strong> Personal phone numbers and exact home addresses stay hidden until a booking is confirmed.
        </span>
      </div>

      {/* Main Grid: Form (7 cols) + Summary Preview Card (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Request Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#EFF6FF] rounded-[8px] p-5 sm:p-6 border border-blue-100 shadow-sm space-y-4"
        >
          {submitted && (
            <div className="bg-[#FFFFFF] border border-blue-200 rounded-[8px] p-3.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 font-bold text-[#1D4ED8]">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Booking request preview ready below.</span>
              </span>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold underline text-gray-600 cursor-pointer"
              >
                Hide alert
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="req-name" className="block text-xs font-semibold mb-1">
                Your Name (Requester)
              </label>
              <input
                id="req-name"
                type="text"
                required
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                placeholder="e.g. Amina Bello"
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>

            <div>
              <label htmlFor="req-contact" className="block text-xs font-semibold mb-1">
                Email or Mobile Number
              </label>
              <input
                id="req-contact"
                type="text"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="name@example.com or +234..."
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="req-student" className="block text-xs font-semibold mb-1">
                Student / Child Name &amp; Class/Level
              </label>
              <input
                id="req-student"
                type="text"
                required
                value={studentNameAndClass}
                onChange={(e) => setStudentNameAndClass(e.target.value)}
                placeholder="e.g. Tariq — Grade 8 / Middle"
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>

            <div>
              <label htmlFor="req-tutor" className="block text-xs font-semibold mb-1">
                Select Tutor
              </label>
              <select
                id="req-tutor"
                value={selectedTutor}
                onChange={(e) => setSelectedTutor(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              >
                {TUTORS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="req-subject" className="block text-xs font-semibold mb-1">
                Subject
              </label>
              <input
                id="req-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Mathematics"
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>

            <div>
              <label htmlFor="req-type" className="block text-xs font-semibold mb-1">
                Booking Type
              </label>
              <select
                id="req-type"
                value={bookingType}
                onChange={(e) => setBookingType(e.target.value as 'Demo Class' | 'Monthly Plan')}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              >
                <option value="Demo Class">Demo Class</option>
                <option value="Monthly Plan">Monthly Plan</option>
              </select>
            </div>

            <div>
              <label htmlFor="req-mode" className="block text-xs font-semibold mb-1">
                Teaching Mode
              </label>
              <select
                id="req-mode"
                value={teachingMode}
                onChange={(e) => setTeachingMode(e.target.value as 'Home' | 'Online' | 'Both')}
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              >
                <option value="Home">Home</option>
                <option value="Online">Online</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>

          {/* Preferred Days */}
          <div>
            <span className="block text-xs font-semibold mb-1.5">Preferred Days</span>
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => {
                const active = preferredDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-1 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                      active
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#1F2937] border-blue-200'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="req-slot" className="block text-xs font-semibold mb-1">
                Preferred Time Slot
              </label>
              <input
                id="req-slot"
                type="text"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                placeholder="e.g. 4:00 PM – 5:30 PM"
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>

            <div>
              <label htmlFor="req-proposal" className="block text-xs font-semibold mb-1">
                Optional Time Proposal
              </label>
              <input
                id="req-proposal"
                type="text"
                value={proposedTime}
                onChange={(e) => setProposedTime(e.target.value)}
                placeholder="Alternative date or time..."
                className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="req-budget" className="block text-xs font-semibold mb-1">
              Budget / Fee Note
            </label>
            <input
              id="req-budget"
              type="text"
              value={budgetNote}
              onChange={(e) => setBudgetNote(e.target.value)}
              placeholder="e.g. Looking for around $25–$35/hr or monthly bundle"
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
          </div>

          <div>
            <label htmlFor="req-notes" className="block text-xs font-semibold mb-1">
              Additional Notes
            </label>
            <textarea
              id="req-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share topics to cover, exam dates, or learning goals..."
              className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer"
            >
              <FiSend className="w-4 h-4" />
              <span>Submit Booking Request</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1F2937] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <FiRotateCcw className="w-3.5 h-3.5 text-[#1D4ED8]" />
              <span>Clear</span>
            </button>
          </div>
        </form>

        {/* Summary Preview Card */}
        <aside className="lg:col-span-5 bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-blue-200/80 pb-3">
            <h2 className="text-base font-bold">Booking Request Summary</h2>
            <span className="px-2.5 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#1D4ED8] text-xs font-bold border border-blue-100">
              {bookingType}
            </span>
          </div>

          <div className="bg-[#FFFFFF] rounded-[8px] p-4 border border-blue-100 space-y-2.5 text-xs sm:text-sm">
            <p className="flex items-center gap-2">
              <FiUser className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span>
                <strong>Requester:</strong> {requesterName || 'Not entered yet'}
              </span>
            </p>
            <p>
              <strong>Contact:</strong> {contactInfo || 'Not entered yet'}
            </p>
            <p>
              <strong>Student &amp; Level:</strong> {studentNameAndClass || 'Not entered yet'}
            </p>
            <p>
              <strong>Tutor:</strong> {selectedTutor}
            </p>
            <p>
              <strong>Subject &amp; Mode:</strong> {subject || '—'} • {teachingMode}
            </p>
            <p className="flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span>
                <strong>Days:</strong> {preferredDays.length ? preferredDays.join(', ') : 'None selected'}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <FiClock className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span>
                <strong>Slot:</strong> {timeSlot || '—'}
              </span>
            </p>
            {proposedTime && (
              <p>
                <strong>Proposed Time:</strong> {proposedTime}
              </p>
            )}
            <p>
              <strong>Budget Note:</strong> {budgetNote || 'Flexible / To discuss'}
            </p>
            {notes && (
              <p className="pt-2 border-t border-gray-100 text-gray-700">
                <strong>Notes:</strong> {notes}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>

   

    </PageLayout>
  );
};

export default BookTutorPage;