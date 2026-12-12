import React, { useState, useRef } from 'react';
import {
  FiSearch,
  FiLock,
  FiCheckCircle,
  FiXCircle,
  FiSlash,
  FiCalendar,
  FiUser,
} from 'react-icons/fi';
import PageLayout from '../componenets/pageLayout';
import Header  from '../componenets/header';

type Perspective = 'visitor_parent' | 'tutor' | 'admin';
type AttendanceStatus = 'Held' | 'Missed' | 'Cancelled';

interface AttendanceRecord {
  id: string;
  date: string;
  month: string;
  student: string;
  tutor: string;
  subject: string;
  status: AttendanceStatus;
  note: string;
}

const INITIAL_RECORDS: AttendanceRecord[] = [
  {
    id: 'att-1',
    date: 'Dec 09, 2026',
    month: '2026-12',
    student: 'Liam (Grade 10)',
    tutor: 'Dr. Elena Rostova',
    subject: 'Mathematics',
    status: 'Held',
    note: 'Covered quadratic equations and practice worksheet.',
  },
  {
    id: 'att-2',
    date: 'Dec 07, 2026',
    month: '2026-12',
    student: 'Maya (Grade 8)',
    tutor: 'Marcus Vance',
    subject: 'Physics',
    status: 'Missed',
    note: 'Student unavailable at scheduled home time.',
  },
  {
    id: 'att-3',
    date: 'Dec 04, 2026',
    month: '2026-12',
    student: 'Tariq (Grade 9)',
    tutor: 'Priya Nair',
    subject: 'English',
    status: 'Cancelled',
    note: 'Cancelled 24 hours ahead; makeup slot planned.',
  },
  {
    id: 'att-4',
    date: 'Nov 26, 2026',
    month: '2026-11',
    student: 'Liam (Grade 10)',
    tutor: 'Dr. Elena Rostova',
    subject: 'Mathematics',
    status: 'Held',
    note: 'Completed trigonometry review ahead of term exam.',
  },
];

const AttendancePage: React.FC = () => {
  const [perspective, setPerspective] = useState<Perspective>('visitor_parent');
  const [records, setRecords] = useState<AttendanceRecord[]>(INITIAL_RECORDS);

  // Sign in / Sign out button state & clicked time
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [actionTime, setActionTime] = useState('');

  // Filter bar states
  const [searchText, setSearchText] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('All');
  const [selectedTutor, setSelectedTutor] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | AttendanceStatus>('All');

  // New session log form state (submitted without useRef)
  const [newDate, setNewDate] = useState('Dec 10, 2026');
  const [newMonth, setNewMonth] = useState('2026-12');
  const [newStudent, setNewStudent] = useState('Liam (Grade 10)');
  const [newTutor, setNewTutor] = useState('Dr. Elena Rostova');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newStatus, setNewStatus] = useState<AttendanceStatus>('Held');
  const [newNote, setNewNote] = useState('');

  // useRef dedicated to quick filter/search input focus
  const filterInputRef = useRef<HTMLInputElement | null>(null);

  const handleAuthToggle = () => {
    setIsSignedIn((prev) => !prev);
    setActionTime(new Date().toLocaleTimeString());
  };

  const studentOptions = ['All', ...Array.from(new Set(records.map((r) => r.student)))];
  const tutorOptions = ['All', ...Array.from(new Set(records.map((r) => r.tutor)))];

  const filteredRecords = records.filter((r) => {
    const matchesStudent = selectedStudent === 'All' || r.student === selectedStudent;
    const matchesTutor = selectedTutor === 'All' || r.tutor === selectedTutor;
    const matchesMonth = selectedMonth === 'All' || r.month === selectedMonth;
    const matchesStatus = selectedStatus === 'All' || r.status === selectedStatus;
    const q = searchText.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.student.toLowerCase().includes(q) ||
      r.tutor.toLowerCase().includes(q) ||
      r.subject.toLowerCase().includes(q) ||
      r.note.toLowerCase().includes(q);

    return (
      matchesStudent &&
      matchesTutor &&
      matchesMonth &&
      matchesStatus &&
      matchesQuery
    );
  });

  const heldCount = filteredRecords.filter((r) => r.status === 'Held').length;
  const missedCount = filteredRecords.filter((r) => r.status === 'Missed').length;
  const cancelledCount = filteredRecords.filter((r) => r.status === 'Cancelled').length;

  const canEditAttendance = perspective === 'tutor' || perspective === 'admin';

  const handleStatusToggle = (id: string, status: AttendanceStatus) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const handleNoteChange = (id: string, note: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, note } : r))
    );
  };

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.trim() || !newTutor.trim()) return;
    setRecords((prev) => [
      {
        id: `att-${Date.now()}`,
        date: newDate.trim() || 'Dec 10, 2026',
        month: newMonth,
        student: newStudent.trim(),
        tutor: newTutor.trim(),
        subject: newSubject.trim() || 'General',
        status: newStatus,
        note: newNote.trim(),
      },
      ...prev,
    ]);
    setNewNote('');
  };

  return (

    <PageLayout>

   
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header + Role/Perspective Switcher */}
      <Header/>
      {/* Header + Role/Perspective Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-blue-100">
         <div className="max-w-xs rounded-[8px] border border-green-200 bg-green-200 px-3 py-2 text-sm font-medium leading-relaxed text-green-900">
         Click Sign in or Sign out to record your daily attendance.
         </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Session Tracking
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
            TutorNest Attendance
          </h1>
          <p className="text-sm text-gray-600 mt-0.5">
            View held, missed, and cancelled sessions across visitors/parents, tutors, and admins.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
          <div className="inline-flex flex-wrap rounded-[8px] bg-[#EFF6FF] p-1 border border-blue-200">
            {(
              [
                { id: 'visitor_parent', label: 'Visitor / Parent View' },
                { id: 'tutor', label: 'Tutor View' },
                { id: 'admin', label: 'Admin View' },
              ] as const
            ).map((view) => (
              <button
                key={view.id}
                type="button"
                onClick={() => setPerspective(view.id)}
                className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold cursor-pointer ${
                  perspective === view.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#1F2937] hover:bg-white/70'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAuthToggle}
            className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
          >
            {isSignedIn ? 'Sign Out' : 'Sign In'}
          </button>
          {actionTime && (
            <span className="px-3 py-1.5 rounded-[8px] bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold">
              {isSignedIn ? 'Signed in' : 'Signed out'} at {actionTime}
            </span>
          )}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-[#EFF6FF] border border-blue-200 rounded-[8px] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm">
        <FiLock className="w-4 h-4 text-[#1D4ED8] shrink-0" />
        <span>
          <strong>Privacy Notice:</strong> Personal phone numbers, emails, and exact home addresses remain hidden until a booking is confirmed.
        </span>
      </div>

      {/* Summary Cards: Held, Missed, Cancelled */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-600">Held Sessions</p>
            <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{heldCount}</p>
          </div>
          <span className="w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
            <FiCheckCircle className="w-5 h-5 text-[#1D4ED8]" />
          </span>
        </div>

        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-600">Missed Sessions</p>
            <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{missedCount}</p>
          </div>
          <span className="w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
            <FiXCircle className="w-5 h-5 text-[#1D4ED8]" />
          </span>
        </div>

        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-600">Cancelled Sessions</p>
            <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{cancelledCount}</p>
          </div>
          <span className="w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
            <FiSlash className="w-5 h-5 text-[#1D4ED8]" />
          </span>
        </div>
      </section>

      {/* Filter Bar (Student, Tutor, Date/Month, Status + useRef Focus) */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 flex items-center">
            <FiSearch className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
            <input
              ref={filterInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Quick filter by student, tutor, subject, or note..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
          </div>

          <button
            type="button"
            onClick={() => filterInputRef.current?.focus()}
            className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer shrink-0"
          >
            Focus Filter
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="flt-student" className="block text-xs font-semibold mb-1">
              Student
            </label>
            <select
              id="flt-student"
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              {studentOptions.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Students' : s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="flt-tutor" className="block text-xs font-semibold mb-1">
              Tutor
            </label>
            <select
              id="flt-tutor"
              value={selectedTutor}
              onChange={(e) => setSelectedTutor(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              {tutorOptions.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Tutors' : t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="flt-month" className="block text-xs font-semibold mb-1">
              Month
            </label>
            <select
              id="flt-month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              <option value="All">All Months</option>
              <option value="2026-12">December 2026</option>
              <option value="2026-11">November 2026</option>
            </select>
          </div>

          <div>
            <label htmlFor="flt-status" className="block text-xs font-semibold mb-1">
              Status
            </label>
            <select
              id="flt-status"
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as 'All' | AttendanceStatus)
              }
              className="w-full px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              <option value="All">All Statuses</option>
              <option value="Held">Held</option>
              <option value="Missed">Missed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </section>

      {/* Log Session Form (Tutor / Admin) */}
      {canEditAttendance && (
        <form
          onSubmit={handleAddSession}
          className="bg-[#EFF6FF] rounded-[8px] p-4 sm:p-5 border border-blue-100 shadow-sm space-y-3"
        >
          <h2 className="text-sm sm:text-base font-bold">
            Log Attendance &amp; Session Note
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              value={newStudent}
              onChange={(e) => setNewStudent(e.target.value)}
              placeholder="Student name"
              className="px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
            <input
              type="text"
              value={newTutor}
              onChange={(e) => setNewTutor(e.target.value)}
              placeholder="Tutor name"
              className="px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
            <input
              type="text"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              placeholder="Date (e.g. Dec 10, 2026)"
              className="px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
            <select
              value={newMonth}
              onChange={(e) => setNewMonth(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              <option value="2026-12">Dec 2026</option>
              <option value="2026-11">Nov 2026</option>
            </select>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as AttendanceStatus)}
              className="px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            >
              <option value="Held">Held</option>
              <option value="Missed">Missed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Subject"
              className="sm:w-44 px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Progress or session note..."
              className="flex-1 px-3 py-2 text-xs sm:text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            >
              Add Entry
            </button>
          </div>
        </form>
      )}

      {/* Attendance Log Table */}
      <section className="bg-[#EFF6FF] rounded-[8px] border border-blue-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm min-w-[760px]">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-100/50 text-[#1F2937]">
              <th className="py-3 px-4 font-bold">Date</th>
              <th className="py-3 px-3 font-bold">Student &amp; Tutor</th>
              <th className="py-3 px-3 font-bold">Status</th>
              <th className="py-3 px-4 font-bold">Progress / Session Note</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-blue-200/70">
            {filteredRecords.map((item) => (
              <tr key={item.id} className="bg-[#FFFFFF]/80 align-top">
                <td className="py-3 px-4 whitespace-nowrap text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#1F2937]">
                    <FiCalendar className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>{item.date}</span>
                  </span>
                </td>

                <td className="py-3 px-3 text-xs">
                  <p className="font-bold text-[#1F2937] flex items-center gap-1">
                    <FiUser className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>
                      {item.student} • {item.subject}
                    </span>
                  </p>
                  <p className="text-gray-600 mt-0.5">Tutor: {item.tutor}</p>
                </td>

                <td className="py-3 px-3">
                  {canEditAttendance ? (
                    <div className="flex flex-wrap gap-1">
                      {(['Held', 'Missed', 'Cancelled'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleStatusToggle(item.id, st)}
                          className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold border cursor-pointer ${
                            item.status === st
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-[#EFF6FF] text-[#1F2937] border-blue-200'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="inline-block px-2.5 py-1 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200 text-xs font-bold">
                      {item.status}
                    </span>
                  )}
                </td>

                <td className="py-3 px-4 min-w-[240px]">
                  {canEditAttendance ? (
                    <input
                      type="text"
                      value={item.note}
                      onChange={(e) => handleNoteChange(item.id, e.target.value)}
                      placeholder="Add progress or session note..."
                      className="w-full px-2.5 py-1.5 text-xs bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                    />
                  ) : (
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {item.note || 'No session note added.'}
                    </p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
     </PageLayout>
  );
};

export default AttendancePage;