import { useState, useEffect, useRef } from 'react';
import favicon from '../../public/favicon.jpg'
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/authAxios';
import authStore from '../pages/store/authStore'
import {
  FiChevronDown,
  FiUser,
  FiCalendar,
} from 'react-icons/fi';
import { GiTeacher } from "react-icons/gi";


export interface TutorNestHeaderProps {
  /** Optional controlled open state for the mobile menu */
  mobileMenuOpen?: boolean;
  /** Optional callback when mobile menu open state changes */
  onMobileMenuChange?: (open: boolean) => void;
  /** Optional placeholder user name; omit or pass empty for signed-out placeholder */
  userName?: string;
}

const NAV_LINKS = [
  { label: 'Find Tutors', to: '/tutors', icon: <GiTeacher className="w-4 h-4" /> },
  { label: 'How It Works', to: '/howItWorksPage', icon: <FiCalendar className="w-4 h-4" /> },
  // { label: 'Safety', to: '/safety', icon: <FiShield className="w-4 h-4" /> },
];

const Header = ({
  mobileMenuOpen,
  onMobileMenuChange,
  // userName = 'Parent Account',
}: TutorNestHeaderProps) => {
  const navigate = useNavigate();

  // Controlled / uncontrolled mobile menu state
  const [internalMenuOpen, setInternalMenuOpen] = useState<boolean>(false);
  const isMenuControlled = typeof mobileMenuOpen === 'boolean';
  const isMenuOpen = isMenuControlled ? mobileMenuOpen : internalMenuOpen;

  // User/account dropdown state
  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  // const [isSignedInPlaceholder, setIsSignedInPlaceholder] = useState<boolean>(Boolean(userName));

  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);
  const [auth, setAuth]= useState<boolean>(false)
  const [authRole, setAuthRole]= useState<string>("")


   // from zustand ===============
  
   const user = authStore((state) => state.user);
  const setUser = authStore((state) => state.setUser);
   const profileImage = user?.user?.profileImage;
  
  useEffect(() => {
    const findUser = async () => {
      // Only contact Laravel when Zustand has no user
      if (!user) {
        try {
          const response = await api.get("/user");
  
          if (response.data.isAuthenticated === true) {
            // Store the complete response from Laravel in Zustand
            setUser(response.data);
            setAuthRole(response.data.role)
            setAuth(response.data.isAuthenticated)
            console.log("User restored:", response.data);
          }
        } catch (error) {
          // No valid Laravel session
          setUser(null);
          setAuth(false);
          setAuthRole("");
          console.log("No authenticated session found" ,error);
        }
      } else {
        setAuthRole(user.role);
        setAuth(user.isAuthenticated === true || user.isAuthenticated === "true");
      }
    };
  
    findUser();
  }, [user, setUser, navigate]);
    
   
    // from zustand ===============

  const setMenuOpen = (nextOpen: boolean) => {
    if (!isMenuControlled) {
      setInternalMenuOpen(nextOpen);
    }
    onMobileMenuChange?.(nextOpen);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        accountOpen &&
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(target)
      ) {
        setAccountOpen(false);
      }

      if (
        isMenuOpen &&
        mobileDrawerRef.current &&
        !mobileDrawerRef.current.contains(target) &&
        mobileToggleRef.current &&
        !mobileToggleRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [accountOpen, isMenuOpen]);

  const handleNavigate = (path: string) => {
    setMenuOpen(false);
    setAccountOpen(false);
    navigate(path);
  };

  // const handleToggleDemoAuthState = () => {
  //   setIsSignedInPlaceholder((prev) => !prev);
  //   setAccountOpen(false);
  // };

  // const displayName = userName?.trim() || 'Parent Account';

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#FFFFFF] border-b border-blue-100 text-[#1F2937] shadow-sm">
      <div className="max-w-6xl mx-auto h-full px-2 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu Toggle + Brand Logo & Wordmark */}
        <div className="flex items-center gap-2.5">
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="tutornest-mobile-menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
          </button>

          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              setAccountOpen(false);
            }}
            className="inline-flex items-center gap-2 rounded-[8px] py-1 hover:bg-[#EFF6FF] transition-colors "
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#1D4ED8] text-white shadow-sm  ">
            <img src={favicon} alt="" className='text-3xl' />
            </span>
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#1E3A8A] ">
              TutorNest
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.to}
              type="button"
              onClick={() => handleNavigate(item.to)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-sm font-medium text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <span className="text-[#1D4ED8]">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right: User / Account Dropdown Trigger */}
        <div ref={accountDropdownRef} className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAccountOpen((prev) => !prev)}
            aria-expanded={accountOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-[8px] bg-[#EFF6FF] hover:bg-blue-100 text-[#1F2937] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1D4ED8] text-white overflow-hidden">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={user?.name ? `${user.name} profile` : 'User profile'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <FiUser className="w-3.5 h-3.5" />
              )}
            </span>
            <span className="hidden lg:inline max-w-[90px] truncate">
              {auth ? (user?.name || 'Account') : 'Guest'}
            </span>
            <FiChevronDown
              className={`w-3.5 h-3.5 text-[#1E3A8A] transition-transform ${
                accountOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div>
            {auth ? (
              <div className="flex items-center gap-1.5">
                <span className="hidden xl:inline-flex max-w-[100px] truncate px-2 py-1 rounded-full bg-blue-50 text-[#1D4ED8] text-[11px] font-bold border border-blue-100">
                  {authRole || user?.role || 'User'}
                </span>
                <Link
                  to="/logout"
                  className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-[8px] border border-blue-200 bg-white text-[#1D4ED8] text-xs font-semibold hover:bg-[#EFF6FF] transition-colors"
                >
                  Logout
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  to="/register"
                  className="hidden sm:inline-flex items-center justify-center px-2.5 py-1.5 rounded-[8px] border border-blue-200 bg-white text-[#1D4ED8] text-xs font-semibold hover:bg-[#EFF6FF] transition-colors"
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-[8px] bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-colors"
                >
                  Log In
                </Link>
              </div>
            )}
          </div>

          {/* {accountOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-[8px] bg-[#FFFFFF] border border-blue-100 shadow-lg py-1.5 z-50"
            >
              <div className="px-3.5 py-2 border-b border-gray-100">
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {isSignedInPlaceholder ? 'Signed in (Preview)' : 'Signed out (Preview)'}
                </p>
                <p className="text-sm font-bold text-[#1F2937] truncate">
                  {isSignedInPlaceholder ? displayName : 'Guest Visitor'}
                </p>
              </div>

              {isSignedInPlaceholder ? (
                <>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavigate('/profile')}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-left text-sm text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <FiUser className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Account Profile</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleToggleDemoAuthState}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-left text-sm text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <FiLogOut className="w-4 h-4 text-[#1E3A8A]" />
                    <span>Logout (Preview)</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleToggleDemoAuthState}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-left text-sm font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                >
                  <FiLogIn className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Login (Preview)</span>
                </button>
              )}
            </div>
          )} */}

          
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isMenuOpen && (
        <div
          id="tutornest-mobile-menu"
          ref={mobileDrawerRef}
          className="md:hidden bg-[#FFFFFF] border-b border-blue-100 shadow-md px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.to}
              type="button"
              onClick={() => handleNavigate(item.to)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] text-sm font-medium text-[#1F2937] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <span className="text-[#1D4ED8]">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          <div className="pt-2 mt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => handleNavigate('/tutors')}
              className="w-full py-2.5 px-4 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Book a Free Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;