import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiUsers,
  FiCheckCircle,
  FiUserCheck,
  FiFileText,
  FiCalendar,
  FiDollarSign,
  FiClock,
  FiAlertTriangle,
  FiBarChart2,
  FiPieChart,
  FiTrendingUp,
  FiMapPin,
  FiActivity,
  FiPlusCircle,
  FiShield,
  FiMessageSquare,
} from 'react-icons/fi';
import PageLayout from '../../componenets/pageLayout';
import Header from '../../componenets/header';

const KPI_CARDS = [
  {
    id: 'total-tutors',
    label: 'Total Tutors',
    value: '1,480',
    delta: '+42 this month',
    icon: <FiUsers className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'verified-tutors',
    label: 'Verified Tutors',
    value: '1,125',
    delta: '76% verified',
    icon: <FiCheckCircle className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'parents',
    label: 'Parents',
    value: '3,920',
    delta: '+118 this month',
    icon: <FiUserCheck className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'open-requirements',
    label: 'Open Requirements',
    value: '94',
    delta: '18 urgent',
    icon: <FiFileText className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'bookings-month',
    label: 'Bookings This Month',
    value: '612',
    delta: '+14% vs last month',
    icon: <FiCalendar className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'revenue',
    label: 'Revenue',
    value: '$18,450',
    delta: 'December 2026',
    icon: <FiDollarSign className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'pending-verifications',
    label: 'Pending Verifications',
    value: '27',
    delta: 'Awaiting ID/doc check',
    icon: <FiClock className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    id: 'open-complaints',
    label: 'Open Complaints',
    value: '5',
    delta: '2 high priority',
    icon: <FiAlertTriangle className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const CHARTS = [
  {
    id: 'signups-day',
    title: 'Signups per Day',
    subtitle: 'Daily parent & tutor registrations (placeholder)',
    icon: <FiBarChart2 className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    id: 'bookings-subject',
    title: 'Bookings by Subject',
    subtitle: 'Math, Sciences, English & Quran share (placeholder)',
    icon: <FiPieChart className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    id: 'revenue-month',
    title: 'Revenue per Month',
    subtitle: 'Monthly platform commission trend (placeholder)',
    icon: <FiTrendingUp className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    id: 'tutors-city',
    title: 'Tutors by City',
    subtitle: 'Distribution across active cities (placeholder)',
    icon: <FiMapPin className="w-4 h-4 text-[#1D4ED8]" />,
  },
];

const INITIAL_ACTIVITY = [
  {
    id: 'act-1',
    text: 'Dr. Elena Rostova uploaded degree & ID for verification.',
    time: '12 mins ago',
    tag: 'Verification',
  },
  {
    id: 'act-2',
    text: 'New parent requirement posted for SS2 Mathematics in GRA.',
    time: '38 mins ago',
    tag: 'Requirement',
  },
  {
    id: 'act-3',
    text: 'Monthly booking confirmed between Maya (Grade 8) and Marcus Vance.',
    time: '1 hour ago',
    tag: 'Booking',
  },
  {
    id: 'act-4',
    text: 'Complaint #104 opened regarding demo schedule change.',
    time: '3 hours ago',
    tag: 'Complaint',
  },
];

const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);
  const [statusNote, setStatusNote] = useState('');

  const topRef = useRef<HTMLDivElement | null>(null);

  const addQuickLog = (label: string, route?: string) => {
    setActivity((prev) => [
      {
        id: `act-${Date.now()}`,
        text: label,
        time: 'Just now',
        tag: 'Admin Action',
      },
      ...prev.slice(0, 5),
    ]);
    setStatusNote(label);
    if (route) {
      navigate(route);
    }
  };

  return (

    <PageLayout>
    
    <div ref={topRef} className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header & Range Switcher */}
      <Header/>
      {/* Header & Range Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-blue-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            TutorNest Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-600 mt-0.5">
            Overview of tutors, parents, bookings, verifications, and revenue.
          </p>
        </div>

        <div className="inline-flex rounded-[8px] bg-[#EFF6FF] p-1 border border-blue-200 self-start sm:self-auto">
          {(
            [
              { id: '7d', label: '7 Days' },
              { id: '30d', label: '30 Days' },
              { id: '90d', label: '90 Days' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPeriod(item.id)}
              className={`px-3 py-1.5 rounded-[6px] text-xs font-semibold cursor-pointer ${
                period === item.id
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#1F2937] hover:bg-white/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions Bar */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => addQuickLog('Opened tutor verification queue')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
          >
            <FiShield className="w-3.5 h-3.5" />
            <span>Review Verifications</span>
          </button>

          <button
            type="button"
            onClick={() => addQuickLog('Navigated to requirements board', '/requirements')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs font-semibold cursor-pointer"
          >
            <FiPlusCircle className="w-3.5 h-3.5" />
            <span>View Requirements</span>
          </button>

          <button
            type="button"
            onClick={() => addQuickLog('Checked open complaints & tickets')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1F2937] border border-blue-200 text-xs font-semibold cursor-pointer"
          >
            <FiMessageSquare className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>Resolve Complaints</span>
          </button>
        </div>

        <span className="text-xs font-semibold text-[#1E3A8A]">
          Window: {period.toUpperCase()}
        </span>
      </section>

      {statusNote && (
        <div className="bg-[#EFF6FF] border border-blue-200 text-[#1E3A8A] px-4 py-2.5 rounded-[8px] text-xs font-semibold flex items-center justify-between">
          <span>{statusNote}</span>
          <button
            type="button"
            onClick={() => setStatusNote('')}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 8 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-xs font-semibold text-gray-600">{kpi.label}</p>
              <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{kpi.value}</p>
              <p className="text-[11px] font-semibold text-[#1D4ED8] mt-1">{kpi.delta}</p>
            </div>
            <span className="w-10 h-10 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center shrink-0">
              {kpi.icon}
            </span>
          </div>
        ))}
      </section>

      {/* 4 Chart Placeholders */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHARTS.map((chart) => (
          <div
            key={chart.id}
            className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-1.5">
                  {chart.icon}
                  <span>{chart.title}</span>
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">{chart.subtitle}</p>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-[6px] bg-[#FFFFFF] text-[#1D4ED8] border border-blue-100">
                {period}
              </span>
            </div>

            <div className="h-44 rounded-[8px] bg-[#FFFFFF] border border-dashed border-blue-300 flex flex-col items-center justify-center text-center p-4">
              <span className="text-xs font-bold text-[#1D4ED8]">Chart Placeholder</span>
              <span className="text-[11px] text-gray-500 mt-0.5">
                Connect charting library or data series for {chart.title}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Recent Activity Feed */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-2">
            <FiActivity className="w-4 h-4 text-[#1D4ED8]" />
            <span>Recent Activity</span>
          </h2>
          <span className="text-xs text-gray-500">{activity.length} updates</span>
        </div>

        <ul className="space-y-2">
          {activity.map((item) => (
            <li
              key={item.id}
              className="bg-[#FFFFFF] rounded-[8px] p-3 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-[6px] bg-[#EFF6FF] text-[#1D4ED8] text-[11px] font-bold shrink-0">
                  {item.tag}
                </span>
                <span className="text-[#1F2937]">{item.text}</span>
              </div>
              <span className="text-xs text-gray-400 shrink-0">{item.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>

    

    </PageLayout>
  );
};

export default AdminDashboardPage;