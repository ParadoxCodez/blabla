import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import GlobalNavbar from './components/GlobalNavbar';
import NotificationToast from './components/NotificationToast';
import LoadingScreen from './components/LoadingScreen';

// Pages
import LandingPage from './pages/LandingPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import AuthPage from './pages/AuthPage';
import NotFoundPage from './pages/NotFoundPage';

// Nurse Pages
import NurseDashboard from './pages/nurse/NurseDashboard';
import PatientMissionPage from './pages/nurse/PatientMissionPage';
import CareTimeline from './pages/nurse/CareTimeline';
import HelpRequestPage from './pages/nurse/HelpRequestPage';
import SkillSetupPage from './pages/nurse/SkillSetupPage';
import QRScannerPage from './pages/nurse/QRScannerPage';

// Doctor Pages
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import PatientDetailsPage from './pages/doctor/PatientDetailsPage';
import UpdateTreatmentPage from './pages/doctor/UpdateTreatmentPage';

// Patient Pages
import PatientDashboard from './pages/patient/PatientDashboard';
import PatientTimeline from './pages/patient/PatientTimeline';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import NurseManagementPage from './pages/admin/NurseManagementPage';

// Shared Pages
import EmergencyPage from './pages/shared/EmergencyPage';
import ShiftHandoffPage from './pages/shared/ShiftHandoffPage';
import ReliefBreakPage from './pages/shared/ReliefBreakPage';

import './App.css';

// Component to scroll to top on navigate
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Has 2 second loading screen on start
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {loading && <LoadingScreen />}

      {!loading && (
        <>
          <ScrollToTop />
          <GlobalNavbar />
          <NotificationToast />

          <div className="app">
            <Routes>
              {/* Core Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/select-role" element={<RoleSelectionPage />} />
              <Route path="/login" element={<AuthPage />} />

              {/* Nurse Routes */}
              <Route path="/nurse/skill-setup" element={<SkillSetupPage />} />
              <Route path="/nurse-dashboard" element={<NurseDashboard />} />
              <Route path="/nurse/patient-missions" element={<PatientMissionPage />} />
              <Route path="/nurse/care-timeline" element={<CareTimeline />} />
              <Route path="/nurse/help-request" element={<HelpRequestPage />} />
              <Route path="/nurse/qr-scanner" element={<QRScannerPage />} />

              {/* Doctor Routes */}
              <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
              <Route path="/doctor/patient-details" element={<PatientDetailsPage />} />
              <Route path="/doctor/update-treatment" element={<UpdateTreatmentPage />} />

              {/* Patient Routes */}
              <Route path="/patient-dashboard" element={<PatientDashboard />} />
              <Route path="/patient/timeline" element={<PatientTimeline />} />

              {/* Admin Routes */}
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin/nurses" element={<NurseManagementPage />} />

              {/* Shared Feature Routes */}
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/shift-handoff" element={<ShiftHandoffPage />} />
              <Route path="/relief-break" element={<ReliefBreakPage />} />

              {/* 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </>
      )}
    </BrowserRouter>
  );
}

export default App;
