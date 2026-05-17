import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Toaster } from 'react-hot-toast';

// Layouts
import DoctorLayout from './layouts/DoctorLayout';

// Doctor Pages
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import AddPatient from './pages/AddPatient';
import PatientManage from './pages/PatientManage';
import Alerts from './pages/Alerts';
import FollowUps from './pages/FollowUps';
import Reminders from './pages/Reminders';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

// Public Patient Pages
import PublicPatient from './pages/PublicPatient';
import PatientPortal from './pages/PatientPortal';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Patient Portal Screens (No Login Required) */}
          <Route path="/patient-portal" element={<PatientPortal />} />
          <Route path="/patient/:id" element={<PublicPatient />} />

          {/* Clinical Follow-Up Administration Screens */}
          <Route 
            path="/dashboard" 
            element={
              <DoctorLayout>
                <Dashboard />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/patients" 
            element={
              <DoctorLayout>
                <Patients />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/patients/add" 
            element={
              <DoctorLayout>
                <AddPatient />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/patient/:id/manage" 
            element={
              <DoctorLayout>
                <PatientManage />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/followups" 
            element={
              <DoctorLayout>
                <FollowUps />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/recovery-updates" 
            element={
              <DoctorLayout>
                <Alerts />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/reminders" 
            element={
              <DoctorLayout>
                <Reminders />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/analytics" 
            element={
              <DoctorLayout>
                <Analytics />
              </DoctorLayout>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <DoctorLayout>
                <Settings />
              </DoctorLayout>
            } 
          />

          {/* Root Redirects straight to Clinical Follow-Up Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>

      {/* Notifications overlay styled for clinical glassmorphism aesthetics */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Inter, Outfit, sans-serif',
            fontSize: '13px',
            fontWeight: 'bold',
            borderRadius: '16px',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
          }
        }}
      />
    </AppProvider>
  );
}

export default App;
