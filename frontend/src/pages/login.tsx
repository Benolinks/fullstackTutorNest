import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/authAxios'
import axios from 'axios';
import authStore from "./store/authStore";
import favicon from '../../public/favicon.jpg'
import {
  FiMail,
  FiLock,
} from 'react-icons/fi';

const Login: React.FC = () => {
  const navigate = useNavigate();

  // Role checkbox states (Tutor vs. Student / Parent)
  const [isStudentRole, setIsStudentRole] = useState(true);
  const [isTutorRole, setIsTutorRole] = useState(false);
  const [error, setError] = useState<string>("")

  // Laravel Breeze standard login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const setUser = authStore((state)=> state.setUser )

  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const selectStudentRole = () => {
    setIsStudentRole(true);
    setIsTutorRole(false);
  };

  const selectTutorRole = () => {
    setIsTutorRole(true);
    setIsStudentRole(false);
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setSubmitted(true);
  setError("");

  try {
    // 1. Get the CSRF cookie from Laravel
    await api.get("/sanctum/csrf-cookie");

    // 2. Send login credentials to Laravel
    const response = await api.post("/login", {
      email,
      password,
      remember: rememberMe,
    });

    // 3. Laravel Breeze normally returns 204 after successful login
    if (response.status === 204) {

      // 4. Fetch the authenticated user's details
      const userResponse = await api.get("/user");

      // 5. Store the user in Zustand
      const userData = userResponse.data;
      setUser(userData);

      console.log("Authenticated user:", userData);

      // 6. Redirect after successful login
      navigate("/");
    }

  } catch (error) {

    if (axios.isAxiosError(error)) {
      console.log("Login error:", error.response?.data);

      if (error.response?.status === 422 || error.response?.status === 401) {
        setError("Invalid email or password");
      } else {
        setError(
          error.response?.data?.message || "Unable to log in. Please try again."
        );
      }
    } else {
      setError("Something went wrong.");
    }

  } finally {
    setSubmitted(false);
  }
};

 

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1F2937] flex flex-col justify-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto space-y-5">
        {/* ============================================================
            DEMO BRAND LOGO & NAME (Replace icon or text easily here)
           ============================================================ */}
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2.5 cursor-pointer"
          >
            {/* Demo Icon: Swap FiHome with any react-icon or custom SVG */}
            <span className="w-18 h-15guid rounded-[8px] bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm">
               <div>
              <img src={favicon} alt=""
              className='bg-white '
              />
             </div>
            </span>
            {/* Brand Name */}
            <span className="text-2xl font-extrabold tracking-tight text-[#1F2937]">
              TutorNest
            </span>
          </button>
          <p className="text-xs sm:text-sm text-gray-600 mt-1.5">
            Sign in to your TutorNest account
          </p>
        </div>

        {/* Laravel Breeze Centered Login Card */}
        <div className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-7 border border-blue-100 shadow-sm">
        
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Checkboxes (Student vs. Tutor) */}
              <div>
                <span className='flex justify-center bg-red-200 mb-6 rounded-xl'>{error}</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
                  Login As
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-center gap-2 p-2.5 rounded-[8px] border cursor-pointer ${
                      isStudentRole
                        ? 'bg-[#FFFFFF] border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                        : 'bg-[#FFFFFF]/80 border-blue-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isStudentRole}
                      onChange={selectStudentRole}
                      className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-bold">Student</span>
                  </label>

                  <label
                    className={`flex items-center gap-2 p-2.5 rounded-[8px] border cursor-pointer ${
                      isTutorRole
                        ? 'bg-[#FFFFFF] border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                        : 'bg-[#FFFFFF]/80 border-blue-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isTutorRole}
                      onChange={selectTutorRole}
                      className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-bold">Tutor</span>
                  </label>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold mb-1">
                  Email
                </label>
                <div className="relative flex items-center">
                  <FiMail className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                  <input
                    ref={emailInputRef}
                    id="login-email"
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold mb-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <FiLock className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-[#1D4ED8] rounded cursor-pointer"
                  />
                  <span>Remember me</span>
                </label>
              </div>

              {/* Breeze Standard Footer: Forgot Password + Log In Button */}
              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="text-xs sm:text-sm font-medium text-gray-600 hover:text-[#1D4ED8] underline text-center sm:text-left cursor-pointer"
                >
                  Forgot your password?
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  {submitted  ? "Log in ... " : "Log in"}
                </button>
              </div>

              {/* Register Link */}
              <div className="pt-3 border-t border-blue-200/80 text-center">
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="text-xs font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] underline cursor-pointer"
                >
                  Need an account? Register
                </button>
              </div>
            </form>
        
        </div>
      </div>
    </div>
  );
};

export default Login;