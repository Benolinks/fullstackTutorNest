import React, { useState, useRef } from 'react';
import api from '../services/authAxios'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import favicon from '../../public/favicon.jpg'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiMapPin,
  FiImage,
  FiUploadCloud,
} from 'react-icons/fi';


const Register: React.FC = () => {
  const navigate = useNavigate();

  // Role checkbox / selector states
  const [isParentRole, setIsParentRole] = useState(true);
  const [isTutorRole, setIsTutorRole] = useState(false);
  const [error , setError] = useState<string>("")


  // Shared fields (Parent / Student & Tutor)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [cityArea, setCityArea] = useState('');
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  

  // Legal checkboxes & UI preview state
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const selectParentRole = () => {
    setIsParentRole(true);
    setIsTutorRole(false);
  };

  const selectTutorRole = () => {
    setIsTutorRole(true);
    setIsParentRole(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms || !agreePrivacy) 
      return;

   
    

    try {
       setSubmitted(true);

       await api.get("/sanctum/csrf-cookie");

       const role = isParentRole ? "Students" : "Tutor"

       const formData = new FormData();

formData.append("role", role);
formData.append("name", name);
formData.append("email", email);
formData.append("password", password);
formData.append("password_confirmation", confirmPassword);
formData.append("mobile", mobile);
formData.append("cityArea", cityArea);

if (certificateFile) {
    formData.append("certificateFile", certificateFile);
}

if (profileImage) {
    formData.append("profileImage", profileImage);
}

formData.append("agreeTerms", agreeTerms ? "1" : "0");
formData.append("agreePrivacy", agreePrivacy ? "1" : "0");

const response = await api.post('/register', formData);

      

      if (response.status === 204) {

       const response =  await api.post('/logout');

       if (response.status === 204){
        navigate("/login");
       }
        navigate("/login");
      }
      
    } catch (submitError: unknown) {
      if (axios.isAxiosError(submitError)) {
        setError(submitError.response?.data?.message || "Registration failed");
      } else {
        setError("Registration failed. Please try again.");
      }
    }finally{
        setSubmitted(false)
      }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1F2937] flex flex-col justify-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-xl mx-auto space-y-5">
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
            <span className="w-18 h-15 rounded-[8px]  text-white flex items-center justify-center shadow-sm">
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
            Create your account to book or offer 1-on-1 home &amp; online lessons
          </p>
        </div>

       
         <div className="bg-[#EFF6FF] rounded-[8px] p-5 sm:p-7 border border-blue-100 shadow-sm"> 
         
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Checkboxes (Parent / Student vs. Tutor) */}
              <div>
                <span className='flex justify-center bg-red-200 mb-6 rounded-xl'>{error}</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
                  Select Your Role
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-[8px] border cursor-pointer ${
                      isParentRole
                        ? 'bg-[#FFFFFF] border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                        : 'bg-[#FFFFFF]/80 border-blue-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isParentRole}
                      onChange={selectParentRole}
                      className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-bold">
                      Parent / Student
                    </span>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-[8px] border cursor-pointer ${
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
                    <span className="text-xs sm:text-sm font-bold">
                      Tutor
                    </span>
                  </label>
                </div>
              </div>

              {/* Common Fields: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold mb-1">
                    Full Name
                  </label>
                  <div className="relative flex items-center">
                    <FiUser className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <input
                      ref={nameInputRef}
                      id="reg-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold mb-1">
                    Email Address
                  </label>
                  <div className="relative flex items-center">
                    <FiMail className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="reg-mobile" className="block text-xs font-semibold mb-1">
                  Mobile Number
                </label>
                <div className="relative flex items-center">
                  <FiPhone className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                  <input
                    id="reg-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              {/* Centered Password Fields */}
              <div className="mx-auto flex w-full max-w-2xl flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <div className="w-full sm:flex-1">
                  <div>
                    <label htmlFor="reg-password" className="block text-xs font-semibold mb-1.5">
                      Password
                    </label>
                    <div className="relative flex items-center">
                      <FiLock className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                      <input
                        id="reg-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="new-password"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-blue-200 rounded-lg transition-colors focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>
                  </div>
                </div>
                <div className="w-full sm:flex-1">
                  <div>
                    <label htmlFor="reg-confirm-password" className="block text-xs font-semibold mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative flex items-center">
                      <FiLock className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                      <input
                        id="reg-confirm-password"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-blue-200 rounded-lg transition-colors focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Common Field: City / Area */}
              <div>
                <label htmlFor="reg-city" className="block text-xs font-semibold mb-1">
                  City / Area
                </label>
                <div className="relative flex items-center">
                  <FiMapPin className="w-4 h-4 text-[#1D4ED8] absolute left-3 pointer-events-none" />
                  <input
                    id="reg-city"
                    type="text"
                    required
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="e.g. Lagos - Lekki, Benin City - GRA"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FFFFFF] border border-blue-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-[8px] border border-blue-200 bg-[#FFFFFF] p-4">
                <span className="block text-xs font-bold text-[#1F2937]">
                  Upload Documents
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label
                      htmlFor="tutor-certificate"
                      className="flex items-center gap-2 text-xs font-semibold text-[#1F2937]"
                    >
                      <FiUploadCloud className="h-4 w-4 text-[#1D4ED8]" />
                      Certificate (PDF or image)
                    </label>
                      <input
                        id="tutor-certificate"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => setCertificateFile(e.target.files?.[0] ?? null)}
                        className="block w-full rounded-[8px] border border-blue-200 bg-white p-2 text-xs file:mr-3 file:rounded file:border-0 file:bg-[#EFF6FF] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#1D4ED8]"
                      />
                    <span className="block text-[11px] text-gray-600">
                      {certificateFile?.name || 'No certificate selected'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="tutor-profile-image"
                      className="flex items-center gap-2 text-xs font-semibold text-[#1F2937]"
                    >
                      <FiImage className="h-4 w-4 text-[#1D4ED8]" />
                      Profile Image
                    </label>
                      <input
                        id="tutor-profile-image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setProfileImage(e.target.files?.[0] ?? null)}
                        className="block w-full rounded-[8px] border border-blue-200 bg-white p-2 text-xs file:mr-3 file:rounded file:border-0 file:bg-[#EFF6FF] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#1D4ED8]"
                      />
                    <span className="block text-[11px] text-gray-600">
                      {profileImage?.name || 'No image selected'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Terms & Privacy Checkboxes */}
              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                  />
                  <span>
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/terms')}
                      className="font-semibold text-[#1D4ED8] underline cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </span>
                </label>

                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreePrivacy}
                    onChange={(e) => setAgreePrivacy(e.target.checked)}
                    className="w-4 h-4 accent-[#1D4ED8] cursor-pointer"
                  />
                  <span>
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/privacy')}
                      className="font-semibold text-[#1D4ED8] underline cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </span>
                </label>
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-xs sm:text-sm font-medium text-gray-600 hover:text-[#1D4ED8] underline text-center sm:text-left cursor-pointer"
                >
                  Already registered? Log in
                </button>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-[8px] bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  {submitted ? "please wait ..." : "Register"}
                </button>
              </div>
            </form>
         
        </div>
      </div>
    </div>
  );
};

export default Register;