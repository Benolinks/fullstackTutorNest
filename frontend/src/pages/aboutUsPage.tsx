import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../componenets/pageLayout';
import Header from '../componenets/header';
import {
  FiTarget,
  FiEye,
  FiShield,
  FiLock,
  FiCheckCircle,
  FiHome,
  FiArrowRight,
  FiUsers,
} from 'react-icons/fi';

const SAFETY_MEASURES = [
  {
    title: 'ID & Credential Verification',
    text: 'Tutors submit government ID, qualifications, and profile details before appearing as verified.',
    icon: <FiCheckCircle className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Private Contact Details',
    text: 'Personal phone numbers and exact home addresses stay hidden until a booking is confirmed.',
    icon: <FiLock className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Safe Home Session Norms',
    text: 'We encourage sessions in open family spaces with a parent or guardian nearby.',
    icon: <FiHome className="w-5 h-5 text-[#1D4ED8]" />,
  },
  {
    title: 'Transparent Reviews & Support',
    text: 'Real parent feedback and simple reporting keep quality and safety front and center.',
    icon: <FiShield className="w-5 h-5 text-[#1D4ED8]" />,
  },
];

const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Tunde Adeyemi',
    role: 'Founder & Product Lead',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    bio: 'Focused on connecting families with dependable, local 1-on-1 educators.',
  },
  {
    id: 'tm-2',
    name: 'Ngozi Okafor',
    role: 'Head of Tutor Verification',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    bio: 'Oversees credential checks, onboarding standards, and home tuition safety.',
  },
  {
    id: 'tm-3',
    name: 'Zainab Bello',
    role: 'Curriculum & Parent Success',
    photo:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    bio: 'Helps parents match learners with the right subject support and study routine.',
  },
  {
    id: 'tm-4',
    name: 'Samir Patel',
    role: 'Platform & UX Engineering',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    bio: 'Builds fast, mobile-first tools for searching tutors and booking demos.',
  },
];

const AboutUsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activePillar, setActivePillar] = useState<'mission' | 'vision'>('mission');
  const topRef = useRef<HTMLDivElement | null>(null);

  return (

    <PageLayout>
    <div ref={topRef} className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}

      {/*  */}
      <Header />
      {/*  */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-8 border border-blue-100 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
          About TutorNest
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
          Making Quality 1-on-1 Home Learning Simple &amp; Trusted
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl leading-relaxed">
          TutorNest helps families find verified home and online tutors who adapt to each student’s pace, curriculum, and confidence goals.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/tutors')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Find a Tutor</span>
            <FiArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/becomeATutorPage')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Become a Tutor</span>
          </button>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => setActivePillar('mission')}
          className={`bg-[#EFF6FF] rounded-[8px] p-5 border shadow-sm space-y-2 cursor-pointer ${
            activePillar === 'mission' ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]' : 'border-blue-100'
          }`}
        >
          <div className="flex items-center gap-2 text-[#1D4ED8]">
            <span className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
              <FiTarget className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-[#1F2937]">Our Mission</h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            To connect parents and students with caring, vetted educators for focused 1-on-1 home tutoring that turns difficult subjects into clear understanding.
          </p>
        </div>

        <div
          onClick={() => setActivePillar('vision')}
          className={`bg-[#EFF6FF] rounded-[8px] p-5 border shadow-sm space-y-2 cursor-pointer ${
            activePillar === 'vision' ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]' : 'border-blue-100'
          }`}
        >
          <div className="flex items-center gap-2 text-[#1D4ED8]">
            <span className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-blue-100 flex items-center justify-center">
              <FiEye className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-[#1F2937]">Our Vision</h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            A neighborhood learning community where every child has access to personalized mentorship at home and every skilled tutor can build a rewarding career.
          </p>
        </div>
      </section>

      {/* Trust & Safety Measures */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-6 border border-blue-100 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            Trust &amp; Safety
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-0.5">
            How We Protect Families &amp; Tutors
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SAFETY_MEASURES.map((item) => (
            <div
              key={item.title}
              className="bg-[#FFFFFF] rounded-[8px] p-4 border border-blue-100 flex items-start gap-3"
            >
              <span className="w-9 h-9 rounded-[8px] bg-[#EFF6FF] flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#1F2937]">{item.title}</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FiUsers className="w-5 h-5 text-[#1D4ED8]" />
          <h2 className="text-xl sm:text-2xl font-bold">Meet the Team</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm text-center flex flex-col items-center"
            >
              <img
                src={member.photo}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#FFFFFF] mb-3"
              />
              <h3 className="text-sm sm:text-base font-bold text-[#1F2937]">{member.name}</h3>
              <p className="text-xs font-semibold text-[#1D4ED8] mt-0.5">{member.role}</p>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>

    


    </PageLayout>
  );
};

export default AboutUsPage;