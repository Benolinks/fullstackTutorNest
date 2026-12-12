import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Home from './pages/home'

import FindTutorsPage from './pages/findTutorsPage'
import TutorProfilePage from './pages/tutorProfilePage'
import SubjectsPage from './pages/subjectsPage'
import Requirementdetails from './pages/requirementdetailsPage'
import HowItWorksPage from './pages/howItWorksPage'
import BecomeATutorPage from './pages/becomeATutorPage'
import AboutUsPage from './pages/aboutUsPage'
import ContactUsPage from './pages/contactUsPage'
import Register from './pages/register'
import Login from './pages/login'
import BookingsPage from './pages/admin/bookingPage'
import BookTutorPage from './pages/bookTutorPage'
import AdminDashboardPage from './pages//admin/adminDashboardPage'
import UserVerificationPage from './pages/admin/userVerificationPage'
import AttendancePage from './pages/attendancePage'
import Logout from './pages/logout';



const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/tutors" element={<FindTutorsPage/>} />
          <Route path="/findTutorsPage" element={<FindTutorsPage/>} />
          <Route path="/tutorProfilePage" element={<TutorProfilePage/>} />
          <Route path="/subjectsPage" element={<SubjectsPage/>} />
          <Route path="/requirementdetailsPage" element={<Requirementdetails/>} />
          <Route path="/howItWorksPage" element={<HowItWorksPage/>} />
          <Route path="/becomeATutorPage" element={<BecomeATutorPage/>} />
          <Route path="/aboutUsPage" element={<AboutUsPage/>} />
          <Route path="/contactUsPage" element={<ContactUsPage/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/logout" element={<Logout/>} />
          <Route path="/attendancePage" element={<AttendancePage/>} />
          <Route path="/admin/bookingPage" element={<BookingsPage/>} />
          <Route path="/bookTutorPage" element={<BookTutorPage/>} />
          <Route path="/admin/adminDashboardPage" element={<AdminDashboardPage/>} />
          <Route path="/admin/userVerificationPage" element={<UserVerificationPage/>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App


