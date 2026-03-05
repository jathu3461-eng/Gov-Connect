import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BottomNav from './components/BottomNav/BottomNav';
import Home from './pages/Home/Home';
import NewReport from './pages/NewReport/NewReport';
import MyReports from './pages/MyReports/MyReports';
import ReportDetails from './pages/ReportDetails/ReportDetails';
import Profile from './pages/Profile/Profile';
import EditProfile from './pages/EditProfile/EditProfile';
import PersonalInfo from './pages/PersonalInfo/PersonalInfo';
import Notifications from './pages/Notifications/Notifications';
import HelpFAQ from './pages/HelpFAQ/HelpFAQ';
import Security from './pages/Security/Security';
import Privacy from './pages/Privacy/Privacy';
import Language from './pages/Language/Language';
import SignIn from './pages/Auth/SignIn';
import SignUp from './pages/Auth/SignUp';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* We place routing logic in the scrollable-content so BottomNav stays fixed */}
        <div className="scrollable-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-report" element={<NewReport />} />
            <Route path="/my-reports" element={<MyReports />} />
            <Route path="/report/:id" element={<ReportDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/personal-info" element={<PersonalInfo />} />
            <Route path="/profile/edit" element={<EditProfile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/help" element={<HelpFAQ />} />
            <Route path="/profile/security" element={<Security />} />
            <Route path="/profile/privacy" element={<Privacy />} />
            <Route path="/profile/language" element={<Language />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/sign-up" element={<SignUp />} />
            {/* Catch all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
