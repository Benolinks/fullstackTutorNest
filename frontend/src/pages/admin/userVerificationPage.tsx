import React, { useState, useRef } from 'react';
import {
  FiSearch,
  FiFileText,
  FiXCircle,
  FiCheckCircle,
  FiClock,
  FiX,
} from 'react-icons/fi';
import Header from '../../componenets/header';
import PageLayout from '../../componenets/pageLayout';

type AssignedRole = 'student' | 'tutor' | null;
type ApprovalStatus = 'pending' | 'approved' | 'rejected';

interface VerificationUser {
  id: string;
  name: string;
  avatar: string;
  email: string;
  mobile: string;
  infoSummary: string;
  documents: string[];
  assignedRole: AssignedRole;
  status: ApprovalStatus;
  remarks: string;
}

const FILTER_TABS = ['All', 'Pending', 'Student', 'Tutor', 'Rejected'] as const;

const INITIAL_USERS: VerificationUser[] = [
  {
    id: 'usr-101',
    name: 'Amaka Nwosu',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80',
    email: 'amaka.nwosu@example.com',
    mobile: '+234 803 412 8890',
    infoSummary: 'Requested Tutor • B.Sc. Math • 4 yrs home tuition',
    documents: ['National_ID.pdf', 'BSc_Math_Certificate.jpg'],
    assignedRole: null,
    status: 'pending',
    remarks: '',
  },
  {
    id: 'usr-102',
    name: 'Tariq Hassan',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
    email: 'tariq.hassan@example.com',
    mobile: '+234 809 221 5410',
    infoSummary: 'Requested Student • Grade 9 • Math & Physics',
    documents: ['Student_Report_Card.pdf'],
    assignedRole: null,
    status: 'pending',
    remarks: '',
  },
  {
    id: 'usr-103',
    name: 'Sonia Alverez',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80',
    email: 'sonia.alverez@example.com',
    mobile: '+234 701 884 1923',
    infoSummary: 'Requested Tutor • M.Ed. English • 6 yrs teaching',
    documents: ['Drivers_License.jpg', 'MEd_Transcript.pdf'],
    assignedRole: 'tutor',
    status: 'approved',
    remarks: 'Credentials verified.',
  },
  {
    id: 'usr-104',
    name: 'Kelechi Obi',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
    email: 'kelechi.obi@example.com',
    mobile: '+234 812 670 3319',
    infoSummary: 'Requested Student • SS1 • Chemistry & Biology',
    documents: ['School_ID_Scan.png'],
    assignedRole: 'student',
    status: 'approved',
    remarks: 'Parent/student details matched.',
  },
  {
    id: 'usr-105',
    name: 'Damilola Ogun',
    avatar:
      'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=160&q=80',
    email: 'damilola.ogun@example.com',
    mobile: '+234 805 990 1204',
    infoSummary: 'Requested Tutor • Unclear ID scan',
    documents: ['Blurry_ID_Upload.jpg'],
    assignedRole: null,
    status: 'rejected',
    remarks: 'Please upload a clearer government ID.',
  },
];

const UserVerificationPage: React.FC = () => {
  const [users, setUsers] = useState<VerificationUser[]>(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<(typeof FILTER_TABS)[number]>('All');
  const [selectedUserId, setSelectedUserId] = useState<string>('usr-101');
  const [docModalUser, setDocModalUser] = useState<VerificationUser | null>(null);
  const [rejectModalUserId, setRejectModalUserId] = useState<string | null>(null);
  const [rejectRemarks, setRejectRemarks] = useState('');

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const pendingCount = users.filter((u) => u.status === 'pending').length;
  const approvedStudentsCount = users.filter(
    (u) => u.status === 'approved' && u.assignedRole === 'student'
  ).length;
  const verifiedTutorsCount = users.filter(
    (u) => u.status === 'approved' && u.assignedRole === 'tutor'
  ).length;
  const rejectedCount = users.filter((u) => u.status === 'rejected').length;

  const selectedUser =
    users.find((u) => u.id === selectedUserId) ?? users[0] ?? null;

  // Mutually exclusive role toggle -> immediately updates role & approval status
  const handleRoleCheckboxChange = (
    userId: string,
    targetRole: 'student' | 'tutor'
  ) => {
    setSelectedUserId(userId);
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const isAlreadySelected = u.assignedRole === targetRole;
        if (isAlreadySelected) {
          return {
            ...u,
            assignedRole: null,
            status: 'pending',
          };
        }
        return {
          ...u,
          assignedRole: targetRole,
          status: 'approved',
        };
      })
    );
  };

  const openRejectModal = (user: VerificationUser) => {
    setSelectedUserId(user.id);
    setRejectModalUserId(user.id);
    setRejectRemarks(user.remarks);
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalUserId) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === rejectModalUserId
          ? {
              ...u,
              assignedRole: null,
              status: 'rejected',
              remarks: rejectRemarks.trim(),
            }
          : u
      )
    );
    setRejectModalUserId(null);
    setRejectRemarks('');
  };

  const handleInlineRemarksChange = (userId: string, value: string) => {
    setSelectedUserId(userId);
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, remarks: value } : u))
    );
  };

  const filteredUsers = users.filter((u) => {
    const matchesTab =
      activeTab === 'All' ||
      (activeTab === 'Pending' && u.status === 'pending') ||
      (activeTab === 'Student' && u.assignedRole === 'student') ||
      (activeTab === 'Tutor' && u.assignedRole === 'tutor') ||
      (activeTab === 'Rejected' && u.status === 'rejected');

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.mobile.toLowerCase().includes(q) ||
      u.infoSummary.toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const renderStatusBadge = (status: ApprovalStatus) => {
    if (status === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-xs font-bold text-[#16A34A] bg-[#FFFFFF] border border-[#16A34A]/40">
          <FiCheckCircle className="w-3.5 h-3.5" />
          <span>Approved</span>
        </span>
      );
    }
    if (status === 'rejected') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-xs font-bold text-[#DC2626] bg-[#FFFFFF] border border-[#DC2626]/40">
          <FiXCircle className="w-3.5 h-3.5" />
          <span>Rejected</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] text-xs font-bold text-[#F59E0B] bg-[#FFFFFF] border border-[#F59E0B]/40">
        <FiClock className="w-3.5 h-3.5" />
        <span>Pending</span>
      </span>
    );
  };

  return (

    <PageLayout>


   
    <div className="bg-[#FFFFFF] text-[#1F2937] max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <Header/>
      {/* Page Header */}
      <div className="pb-4 border-b border-blue-100">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
          Admin Review
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
          User &amp; Role Verification
        </h1>
        <p className="text-sm text-gray-600 mt-0.5">
          Review sign-ups, inspect documents, and assign Student or Tutor roles.
        </p>
      </div>

      {/* 1. Summary Status Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-600">Total Pending</p>
          <p className="text-2xl font-extrabold text-[#F59E0B] mt-1">{pendingCount}</p>
        </div>

        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-600">Approved Students</p>
          <p className="text-2xl font-extrabold text-[#16A34A] mt-1">
            {approvedStudentsCount}
          </p>
        </div>

        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-600">Verified Tutors</p>
          <p className="text-2xl font-extrabold text-[#16A34A] mt-1">
            {verifiedTutorsCount}
          </p>
        </div>

        <div className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-600">Rejected</p>
          <p className="text-2xl font-extrabold text-[#DC2626] mt-1">{rejectedCount}</p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#EFF6FF] rounded-[8px] p-4 border border-blue-100 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 flex items-center">
            <FiSearch className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, mobile, or request info..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            />
          </div>

          <button
            type="button"
            onClick={() => searchInputRef.current?.focus()}
            className="px-4 py-2 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer shrink-0"
          >
            Focus Search
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FFFFFF] text-[#1F2937] border-blue-200 hover:bg-blue-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* 2. User Verification Table */}
      <section className="bg-[#EFF6FF] rounded-[8px] border border-blue-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm min-w-[820px]">
          <thead>
            <tr className="border-b border-blue-200 text-[#1F2937] bg-blue-100/50">
              <th className="py-3 px-4 font-bold">User</th>
              <th className="py-3 px-3 font-bold">Email / Mobile</th>
              <th className="py-3 px-3 font-bold">Requested Info &amp; Docs</th>
              <th className="py-3 px-3 font-bold">Status</th>
              <th className="py-3 px-3 font-bold">Assign Role</th>
              <th className="py-3 px-4 font-bold">Remarks &amp; Reject</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-blue-200/70">
            {filteredUsers.map((user) => {
              const isRowSelected = selectedUser?.id === user.id;
              return (
                <tr
                  key={user.id}
                  onClick={() => setSelectedUserId(user.id)}
                  className={`align-top transition-colors ${
                    isRowSelected ? 'bg-[#FFFFFF]' : 'bg-[#EFF6FF]/50 hover:bg-[#FFFFFF]/80'
                  }`}
                >
                  {/* User Name & Avatar */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border border-blue-200 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-[#1F2937]">{user.name}</p>
                        <p className="text-[11px] text-gray-500">{user.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Email / Mobile */}
                  <td className="py-3.5 px-3 text-xs">
                    <p className="font-medium text-[#1F2937]">{user.email}</p>
                    <p className="text-gray-500 mt-0.5">{user.mobile}</p>
                  </td>

                  {/* Requested Info & Docs Trigger */}
                  <td className="py-3.5 px-3 text-xs max-w-[230px]">
                    <p className="text-gray-700 leading-snug">{user.infoSummary}</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUserId(user.id);
                        setDocModalUser(user);
                      }}
                      className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] font-semibold border border-blue-200 cursor-pointer"
                    >
                      <FiFileText className="w-3.5 h-3.5" />
                      <span>Docs ({user.documents.length})</span>
                    </button>
                  </td>

                  {/* Approval Status Badge */}
                  <td className="py-3.5 px-3">{renderStatusBadge(user.status)}</td>

                  {/* Mutually Exclusive Student & Tutor Checkboxes */}
                  <td
                    className="py-3.5 px-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-col gap-1.5 text-xs">
                      <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={user.assignedRole === 'student'}
                          onChange={() => handleRoleCheckboxChange(user.id, 'student')}
                          className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                        />
                        <span>Student</span>
                      </label>

                      <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={user.assignedRole === 'tutor'}
                          onChange={() => handleRoleCheckboxChange(user.id, 'tutor')}
                          className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                        />
                        <span>Tutor</span>
                      </label>
                    </div>
                  </td>

                  {/* Verification Remarks + Reject Button */}
                  <td
                    className="py-3.5 px-4 space-y-2 min-w-[200px]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      value={user.remarks}
                      onChange={(e) => handleInlineRemarksChange(user.id, e.target.value)}
                      placeholder="Verification note..."
                      className="w-full px-2.5 py-1.5 text-xs bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
                    />
                    <button
                      type="button"
                      onClick={() => openRejectModal(user)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#FFFFFF] hover:bg-red-50 text-[#DC2626] border border-[#DC2626]/40 text-xs font-semibold cursor-pointer"
                    >
                      <FiXCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Documents Preview Modal */}
      {docModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setDocModalUser(null)}
          />
          <div className="relative w-full max-w-md bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-200 shadow-xl z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-base font-bold">{docModalUser.name} — Documents</h2>
                <p className="text-xs text-gray-500">{docModalUser.infoSummary}</p>
              </div>
              <button
                type="button"
                onClick={() => setDocModalUser(null)}
                className="p-1.5 rounded-[8px] bg-[#EFF6FF] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-2">
              {docModalUser.documents.map((doc) => (
                <li
                  key={doc}
                  className="p-3 rounded-[8px] bg-[#EFF6FF] border border-blue-100 flex items-center gap-2.5 text-xs font-semibold"
                >
                  <FiFileText className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setDocModalUser(null)}
              className="w-full py-2 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

      {/* Reject & Remarks Modal */}
      {rejectModalUserId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setRejectModalUserId(null)}
          />
          <form
            onSubmit={handleRejectSubmit}
            className="relative w-full max-w-md bg-[#FFFFFF] rounded-[8px] p-5 border border-blue-200 shadow-xl z-10 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#DC2626]">
                Reject Verification
              </h2>
              <button
                type="button"
                onClick={() => setRejectModalUserId(null)}
                className="p-1.5 rounded-[8px] bg-[#EFF6FF] cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label htmlFor="reject-remarks" className="block text-xs font-semibold mb-1">
                Rejection Remarks / Reason
              </label>
              <textarea
                id="reject-remarks"
                rows={3}
                required
                value={rejectRemarks}
                onChange={(e) => setRejectRemarks(e.target.value)}
                placeholder="Explain why the submission was rejected..."
                className="w-full px-3 py-2 text-sm bg-[#EFF6FF] border border-blue-200 rounded-[8px]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectModalUserId(null)}
                className="px-4 py-2 rounded-[8px] bg-[#EFF6FF] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[8px] bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reject
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
     </PageLayout>
  );
};

export default UserVerificationPage;