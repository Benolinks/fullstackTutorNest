import React, { useState } from 'react';
import { FiSidebar } from 'react-icons/fi';
import Sidebar, { type TutorNestRole } from './sidebar';


export interface PageLayoutProps {
  children: React.ReactNode;
  /** Optional role passed to TutorNestSidebar */
  role?: TutorNestRole;
  /** Optional placeholder user name passed to TutorNestHeader */
  userName?: string;
  /** Optional initial sidebar open state on mobile */
  defaultSidebarOpen?: boolean;
}

const PageLayout = ({
  children,
  role,
  defaultSidebarOpen = false,
}: PageLayoutProps) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(defaultSidebarOpen);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1F2937] flex flex-col">
      {/* Top Header */}
     

      {/* Body Below Fixed Header (pt-16 matches 4rem/64px header height) */}
      <div className="flex flex-1 pt-16">
        {/* Sidebar (Desktop Rail + Mobile Drawer) */}
        <Sidebar
          role={role}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Main Content Area (no page-level top navbar) */}
        <main className="flex-1 min-w-0 bg-[#FFFFFF]">
          {/* Compact Mobile Sidebar Toggle Bar */}
          <div className="md:hidden px-4 sm:px-6 pt-3 pb-1 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-expanded={mobileSidebarOpen}
              aria-controls="sidebar-mobile-drawer"
              aria-label={mobileSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <FiSidebar className="w-4 h-4" />
              <span>Menu</span>
            </button>
          </div>

          {/* Padded Page Content */}
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default PageLayout;