import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaBook } from "react-icons/fa";
import { FaRegAddressBook } from "react-icons/fa6";
import { BsFileBarGraph } from "react-icons/bs";
import {
  FiHome,
  FiSearch,
  FiBookOpen,
  FiShield, 
  FiCalendar,
  FiUsers,
  FiDollarSign,
  FiCheckCircle,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiAward,
  FiFileText,
  FiBarChart2,
} from 'react-icons/fi';
import { DiRequirejs } from "react-icons/di";
import { GiTeacher } from "react-icons/gi";
import { MdContactMail } from "react-icons/md";
import { FcAbout } from "react-icons/fc";

export type TutorNestRole = 'visitor' | 'parent' | 'tutor' | 'admin';

export interface SidebarNavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

export interface TutorNestSidebarProps {
  /** Active role controlling role-specific navigation links */
  role?: TutorNestRole;
  /** Callback when user switches role in the sidebar preview switcher */
  onRoleChange?: (role: TutorNestRole) => void;
  /** Controlled open state for mobile drawer */
  mobileOpen?: boolean;
  /** Callback when mobile drawer requests close */
  onCloseMobile?: () => void;
  /** Optional controlled desktop collapsed state */
  collapsed?: boolean;
  /** Callback when desktop collapsed state toggles */
  onToggleCollapse?: (collapsed: boolean) => void;
}

const ROLE_LABELS: Record<TutorNestRole, string> = {
  visitor: 'Visitor',
  parent: 'Parent',
  tutor: 'Tutor',
  admin: 'Admin',
};

const ROLE_NAV_ITEMS: Record<TutorNestRole, SidebarNavItem[]> = {
  visitor: [
    { label: 'Home', to: '/', icon: <FiHome className="w-4 h-4" /> },
    { label: 'Find Tutors', to: '/findTutorsPage', icon: <FiSearch className="w-4 h-4" /> },
    { label: 'Become A tutor', to: '/becomeATutorPage', icon: <GiTeacher className="w-4 h-4" /> },
    { label: 'Subjects', to: '/subjectsPage', icon: <FiBookOpen className="w-4 h-4" /> },
    { label: 'How It Works', to: '/howItWorksPage', icon: <FiCalendar className="w-4 h-4" /> },
    { label: 'Safety & Vetting', to: '/safety', icon: <FiShield className="w-4 h-4" /> },
    { label: 'Booking a tutor', to: '/bookTutorPage', icon: <FaBook  className="w-4 h-4" /> },
    { label: 'Attendance', to: '/attendancePage', icon: <BsFileBarGraph   className="w-4 h-4" /> },
    { label: 'Requirement Details', to: '/requirementdetailsPage', icon: <DiRequirejs className="w-6 h-6" /> },
    { label: 'Contact Us ', to: '/contactUsPage', icon: <MdContactMail className="w-4 h-4" /> },
    { label: 'About Us ', to: '/aboutUsPage', icon: <FcAbout className="w-4 h-4" /> },
  ],
  parent: [
    { label: 'Overview', to: '/parent', icon: <FiHome className="w-4 h-4" /> },
    { label: 'Demo & Sessions', to: '/parent/sessions', icon: <FiCalendar className="w-4 h-4" /> },
    { label: 'Learning Progress', to: '/parent/progress', icon: <FiAward className="w-4 h-4" /> },
    { label: 'Billing & Plans', to: '/parent/billing', icon: <FiDollarSign className="w-4 h-4" /> },
    { label: 'Settings', to: '/parent/settings', icon: <FiSettings className="w-4 h-4" /> },
  ],
  tutor: [
    { label: 'Tutor Hub', to: '/findTutorsPage', icon: <FiHome className="w-4 h-4" /> },
     { label: 'Tutors Profile', to: '/tutorProfilePage', icon: <FiSearch className="w-4 h-4" /> },
    { label: 'Demo Requests', to: '/tutor/demos', icon: <FiCalendar className="w-4 h-4" /> },
    { label: 'My Students', to: '/tutor/students', icon: <FiUsers className="w-4 h-4" /> },
    { label: 'Session Logs', to: '/tutor/logs', icon: <FiFileText className="w-4 h-4" /> },
    { label: 'Earnings', to: '/tutor/earnings', icon: <FiDollarSign className="w-4 h-4" /> },
    { label: 'Verification', to: '/tutor/verification', icon: <FiCheckCircle className="w-4 h-4" /> },
  ],
  admin: [
    { label: 'Admin Overview', to: '/admin/adminDashboardPage', icon: <FiBarChart2 className="w-4 h-4" /> },
    { label: 'Users Approvals', to: '/admin/userVerificationPage', icon: <FiCheckCircle className="w-4 h-4" /> },
    { label: 'Parents & Tutors', to: '/admin/users', icon: <FiUsers className="w-4 h-4" /> },
    { label: 'Demo Bookings', to: '/admin/bookings', icon: <FiCalendar className="w-4 h-4" /> },
    { label: 'Platform Reports', to: '/admin/reports', icon: <FiFileText className="w-4 h-4" /> },
    { label: 'System Settings', to: '/admin/settings', icon: <FiSettings className="w-4 h-4" /> },
     { label: 'Bookings', to: 'admin/bookingPage', icon: <FaRegAddressBook  className="w-4 h-4" /> },
  ],
};

 const Sidebar = ({
  role = 'visitor',
  onRoleChange,
  mobileOpen = false,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
}: TutorNestSidebarProps) =>{
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [activeRole, setActiveRole] = useState<TutorNestRole>(role);
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);



  const isCollapsed = typeof collapsed === 'boolean' ? collapsed : internalCollapsed;

  const handleToggleCollapse = () => {
    const next = !isCollapsed;
    if (typeof collapsed !== 'boolean') {
      setInternalCollapsed(next);
    }
    onToggleCollapse?.(next);
  };

  const handleSelectRole = (nextRole: TutorNestRole) => {
    setActiveRole(nextRole);
    onRoleChange?.(nextRole);
  };

  const closeMobileDrawer = () => {
    onCloseMobile?.();
  };

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileDrawer();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (to: string, isMobile: boolean) => {
    navigate(to);
    if (isMobile) {
      closeMobileDrawer();
    }
  };

  const navItems = ROLE_NAV_ITEMS[activeRole];

  const renderNavContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full justify-between py-4 px-3 select-none">
      <div>
        {/* Top Row: Role Badge / Close or Collapse */}
        <div className="flex items-center justify-between gap-2 px-1 mb-3">
          {(!isCollapsed || isMobile) && (
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              {ROLE_LABELS[activeRole]} Menu
            </span>
          )}

          {isMobile ? (
            <button
              type="button"
              onClick={closeMobileDrawer}
              aria-label="Close sidebar"
              className="ml-auto inline-flex items-center justify-center w-8 h-8 rounded-[8px] text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleToggleCollapse}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="ml-auto inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#EFF6FF] text-[#1D4ED8] hover:bg-blue-100 transition-colors cursor-pointer"
            >
              {isCollapsed ? (
                <FiChevronRight className="w-4 h-4" />
              ) : (
                <FiChevronLeft className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Role Switcher (Visitor / Parent / Tutor / Admin) */}
        {(!isCollapsed || isMobile) && (
          <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-[8px] bg-[#EFF6FF] mb-4">
            {(Object.keys(ROLE_LABELS) as TutorNestRole[]).map((roleKey) => {
              const selected = activeRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => handleSelectRole(roleKey)}
                  className={`py-1.5 px-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1D4ED8] text-white shadow-sm'
                      : 'text-[#1F2937] hover:bg-white/80'
                  }`}
                >
                  {ROLE_LABELS[roleKey]}
                </button>
              );
            })}
          </div>
        )}

        {/* Navigation Items */}
        <nav aria-label="Sidebar navigation" className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);

            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleNavClick(item.to, isMobile)}
                title={isCollapsed && !isMobile ? item.label : undefined}
                className={`w-full flex items-center ${
                  isCollapsed && !isMobile ? 'justify-center px-2' : 'justify-start gap-3 px-3'
                } py-2.5 rounded-[8px] text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold border-l-4 border-[#1D4ED8]'
                    : 'text-[#1F2937] hover:bg-[#EFF6FF]/70 hover:text-[#1D4ED8]'
                }`}
              >
                <span className={isActive ? 'text-[#1D4ED8]' : 'text-[#1E3A8A]'}>
                  {item.icon}
                </span>
                {(!isCollapsed || isMobile) && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Helper Note */}
      {(!isCollapsed || isMobile) && (
        <div className="mt-4 pt-3 border-t border-blue-100 px-2">
          <p className="text-[11px] text-gray-500 leading-snug">
            TutorNest • Verified home tutors &amp; 1-on-1 demos.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Fixed/Sticky Sidebar */}
      <aside
        aria-label="Desktop sidebar"
        className={`hidden md:block shrink-0 bg-[#FFFFFF] border-r border-blue-100 text-[#1F2937] transition-all duration-200 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {renderNavContent(false)}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 transition-opacity"
            onClick={closeMobileDrawer}
          />
          <div
            ref={drawerRef}
            id="sidebar-mobile-drawer"
            className="relative w-72 max-w-[82vw] h-full bg-[#FFFFFF] text-[#1F2937] shadow-xl z-10 overflow-y-auto"
          >
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;