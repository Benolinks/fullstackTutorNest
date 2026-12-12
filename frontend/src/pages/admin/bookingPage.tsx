import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../componenets/header';
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiStar,
  FiRefreshCw,
  FiXCircle,
  FiRepeat,
  FiMessageSquare,
  FiX,
  FiCheckCircle,
} from 'react-icons/fi';
import PageLayout from '../../componenets/pageLayout';

const TABS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

const INITIAL_BOOKINGS = [
  {
    id: 'bk-1',
    tutorName: 'Dr. Elena Rostova',
    subject: 'Mathematics (O/A Levels)',
    student: 'Liam (Grade 10)',
    type: 'Demo',
    dateTime: 'Dec 12, 2026 • 4:00 PM',
    location: 'GRA, Benin City',
    fee: 'Free Demo',
    status: 'Pending',
  },
  {
    id: 'bk-2',
    tutorName: 'Marcus Vance',
    subject: 'Physics & Chemistry',
    student: 'Maya (Grade 8)',
    type: 'Monthly',
    dateTime: 'Dec 11, 2026 • 5:00 PM',
    location: 'Westwood',
    fee: '$240/mo',
    status: 'Confirmed',
  },
  {
    id: 'bk-3',
    tutorName: 'Priya Nair',
    subject: 'English & Writing',
    student: 'Liam (Grade 10)',
    type: 'Monthly',
    dateTime: 'Nov 28, 2026 • 3:30 PM',
    location: 'Oakridge',
    fee: '$200/mo',
    status: 'Completed',
  },
  {
    id: 'bk-4',
    tutorName: 'Daniel Okafor',
    subject: 'Computer Science',
    student: 'Maya (Grade 8)',
    type: 'Demo',
    dateTime: 'Nov 15, 2026 • 4:30 PM',
    location: 'Eastside',
    fee: 'Free Demo',
    status: 'Cancelled',
  },
];

const BookingsPage: React.FC = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [notice, setNotice] = useState('');

  // Reschedule modal state
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newDateTime, setNewDateTime] = useState('');

  // Review modal state
  const [reviewTutor, setReviewTutor] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSaved, setReviewSaved] = useState(false);

  useEffect(() => {
    if (!rescheduleId && !reviewTutor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRescheduleId(null);
        setReviewTutor(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [rescheduleId, reviewTutor]);

  const visibleBookings =
    activeTab === 'All'
      ? bookings
      : bookings.filter((b) => b.status === activeTab);

  const handleCancel = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b))
    );
    setNotice('Booking cancelled.');
  };

  const handleBookNextMonth = (tutorName: string, subject: string) => {
    setBookings((prev) => [
      {
        id: `bk-${Date.now()}`,
        tutorName,
        subject,
        student: 'Liam (Grade 10)',
        type: 'Monthly',
        dateTime: 'Jan 05, 2027 • 4:00 PM',
        location: 'Home Session',
        fee: '$240/mo',
        status: 'Confirmed',
      },
      ...prev,
    ]);
    setNotice(`Next month booked with ${tutorName}.`);
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleId || !newDateTime.trim()) return;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === rescheduleId ? { ...b, dateTime: newDateTime, status: 'Pending' } : b
      )
    );
    setNotice('Booking rescheduled.');
    setRescheduleId(null);
    setNewDateTime('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSaved(true);
  };

  return (

    <PageLayout>



   

    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-5">
      
      {/* Header */}
      <Header/>
      {/* Header */}


      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-blue-100">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">My Bookings</h1>
          <p className="text-sm text-gray-600 mt-0.5">
            Manage your demo classes and monthly tutoring bookings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/tutors')}
          className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold self-start sm:self-auto cursor-pointer"
        >
          Find a Tutor
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2 bg-[#EFF6FF] p-2 rounded-[8px] border border-blue-100">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 rounded-[8px] text-xs font-semibold cursor-pointer ${
              activeTab === tab
                ? 'bg-[#1D4ED8] text-white'
                : 'bg-[#FFFFFF] text-[#1F2937] hover:bg-blue-50 border border-blue-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notice */}
      {notice && (
        <div className="bg-[#EFF6FF] border border-blue-200 text-[#1E3A8A] px-4 py-2.5 rounded-[8px] text-xs font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Booking Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleBookings.map((item) => (
          <div
            key={item.id}
            className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-[6px] bg-[#FFFFFF] text-[#1D4ED8] border border-blue-100 mb-1">
                    {item.type}
                  </span>
                  <h2 className="text-base font-bold">{item.tutorName}</h2>
                  <p className="text-xs text-gray-600">
                    {item.subject} • {item.student}
                  </p>
                </div>

                <span className="text-xs font-bold px-2.5 py-1 rounded-[8px] bg-[#FFFFFF] text-[#1F2937] border border-blue-200">
                  {item.status}
                </span>
              </div>

              <div className="text-xs text-gray-700 space-y-1 pt-2 border-t border-blue-200/70">
                <p className="flex items-center gap-1.5">
                  <FiCalendar className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>{item.dateTime}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <FiMapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>{item.location}</span>
                </p>
                <p className="flex items-center gap-1.5 font-bold text-[#1D4ED8]">
                  <FiClock className="w-3.5 h-3.5" />
                  <span>{item.fee}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-blue-200/70">
              {item.status !== 'Cancelled' && item.status !== 'Completed' && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setRescheduleId(item.id);
                      setNewDateTime(item.dateTime);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs font-semibold cursor-pointer"
                  >
                    <FiRefreshCw className="w-3.5 h-3.5" />
                    <span>Reschedule</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCancel(item.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-gray-700 border border-gray-200 text-xs font-semibold cursor-pointer"
                  >
                    <FiXCircle className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>
                </>
              )}

              {item.status === 'Completed' && (
                <>
                  <button
                    type="button"
                    onClick={() => handleBookNextMonth(item.tutorName, item.subject)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
                  >
                    <FiRepeat className="w-3.5 h-3.5" />
                    <span>Book Next Month</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReviewTutor(item.tutorName);
                      setReviewSaved(false);
                      setComment('');
                      setRating(5);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs font-semibold cursor-pointer"
                  >
                    <FiStar className="w-3.5 h-3.5" />
                    <span>Leave Review</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => navigate('/messages')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1F2937] border border-blue-100 text-xs font-semibold cursor-pointer"
              >
                <FiMessageSquare className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Message</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Table */}
      <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-blue-200 text-[#1F2937]">
              <th className="py-2 pr-3 font-bold">Tutor</th>
              <th className="py-2 px-3 font-bold">Type</th>
              <th className="py-2 px-3 font-bold">Schedule</th>
              <th className="py-2 px-3 font-bold">Fee</th>
              <th className="py-2 pl-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-200/60">
            {visibleBookings.map((b) => (
              <tr key={b.id}>
                <td className="py-2.5 pr-3 font-semibold">{b.tutorName}</td>
                <td className="py-2.5 px-3">{b.type}</td>
                <td className="py-2.5 px-3">{b.dateTime}</td>
                <td className="py-2.5 px-3 font-bold text-[#1D4ED8]">{b.fee}</td>
                <td className="py-2.5 pl-3 font-semibold">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reschedule Modal */}
      {rescheduleId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setRescheduleId(null)}
          />
          <form
            onSubmit={handleRescheduleSubmit}
            className="relative w-full max-w-sm bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-200 shadow-xl z-10 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Reschedule Booking</h2>
              <button
                type="button"
                onClick={() => setRescheduleId(null)}
                className="p-1 rounded-[8px] bg-[#EFF6FF] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label htmlFor="resched-input" className="block text-xs font-semibold mb-1">
                New Date &amp; Time
              </label>
              <input
                id="resched-input"
                type="text"
                required
                value={newDateTime}
                onChange={(e) => setNewDateTime(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
            >
              Save New Time
            </button>
          </form>
        </div>
      )}

      {/* Leave Review Modal */}
      {reviewTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setReviewTutor(null)}
          />
          <div className="relative w-full max-w-sm bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-200 shadow-xl z-10 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Review {reviewTutor}</h2>
              <button
                type="button"
                onClick={() => setReviewTutor(null)}
                className="p-1 rounded-[8px] bg-[#EFF6FF] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {reviewSaved ? (
              <div className="py-4 text-center space-y-2">
                <FiCheckCircle className="w-8 h-8 text-[#1D4ED8] mx-auto" />
                <p className="text-sm font-bold">Review Saved ({rating}★)</p>
                <button
                  type="button"
                  onClick={() => setReviewTutor(null)}
                  className="px-4 py-1.5 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <div>
                  <label htmlFor="rev-rating" className="block text-xs font-semibold mb-1">
                    Rating
                  </label>
                  <select
                    id="rev-rating"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rev-comment" className="block text-xs font-semibold mb-1">
                    Comment
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share how sessions went..."
                    className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  Submit Review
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

export default BookingsPage;