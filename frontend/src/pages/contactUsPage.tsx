import React, { useState, useRef } from 'react';
import Header from '../componenets/header';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiRotateCcw,
} from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import PageLayout from '../componenets/pageLayout';

const CONTACT_DETAILS = [
  {
    label: 'Email Support',
    value: 'support@tutornest.edu',
    icon: <FiMail className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    label: 'Phone / WhatsApp',
    value: '+234 (0) 800 888 6737',
    icon: <FiPhone className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    label: 'Office Location',
    value: 'Victoria Island, Lagos',
    icon: <FiMapPin className="w-4 h-4 text-[#1D4ED8]" />,
  },
  {
    label: 'Support Hours',
    value: 'Mon – Sat, 8:00 AM – 7:00 PM WAT',
    icon: <FiClock className="w-4 h-4 text-[#1D4ED8]" />,
  },
];

const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://facebook.com', icon: <FaFacebook className="w-4 h-4" /> },
  { name: 'Instagram', href: 'https://instagram.com', icon: <FaInstagram className="w-4 h-4" /> },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: <FaLinkedin className="w-4 h-4" /> },
  { name: 'Twitter', href: 'https://twitter.com', icon: <FaTwitter className="w-4 h-4" /> },
];

const ContactUsPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      nameInputRef.current?.focus();
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  return (

    <PageLayout>
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Header/>
      {/* Header */}
      <section className="pb-4 border-b border-blue-100">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
          Contact Us
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
          Get in Touch With TutorNest
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Questions about home tutoring demos, tutor verification, or support? Send us a message.
        </p>
      </section>

      {/* Form + Contact Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Contact Form (7 cols) */}
        <section className="lg:col-span-7 bg-[#EFF6FF] rounded-[8px] p-5 sm:p-6 border border-blue-100 shadow-sm">
          {submitted ? (
            <div className="py-8 text-center space-y-3 bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-100">
              <FiCheckCircle className="w-10 h-10 text-[#1D4ED8] mx-auto" />
              <h2 className="text-lg font-bold">Message Ready</h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                Thanks, <strong>{name}</strong>. Your inquiry regarding{' '}
                <strong>{subject || 'General Support'}</strong> has been recorded in this preview.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
              >
                <FiRotateCcw className="w-3.5 h-3.5" />
                <span>Send Another Message</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Send a Message</h2>
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="text-xs font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
                >
                  Focus Name
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold mb-1">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold mb-1">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Demo booking, tutor help..."
                    className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold mb-1">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold shadow-sm cursor-pointer"
              >
                <FiSend className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </section>

        {/* Contact Details & Social Links (5 cols) */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3">
            <h2 className="text-base font-bold">Contact Details</h2>
            <div className="space-y-2.5">
              {CONTACT_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#FFFFFF] p-3 rounded-[8px] border border-blue-100 flex items-center gap-3"
                >
                  <span className="w-8 h-8 rounded-[8px] bg-[#EFF6FF] flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-gray-500">{item.label}</p>
                    <p className="text-xs sm:text-sm font-bold text-[#1F2937] truncate">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EFF6FF] rounded-[8px] p-5 border border-blue-100 shadow-sm space-y-3">
            <h2 className="text-base font-bold">Follow TutorNest</h2>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-[#FFFFFF] hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 text-xs font-semibold"
                >
                  {soc.icon}
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>

    


    </PageLayout>
  );
};

export default ContactUsPage;