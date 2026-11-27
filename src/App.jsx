import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorDirectory from './pages/DoctorDirectory';
import AppointmentBooking from './pages/AppointmentBooking';
import AppointmentCalendar from './pages/AppointmentCalendar';
import VirtualConsultation from './pages/VirtualConsultation';
import EPrescription from './pages/EPrescription';
import MedicalRecords from './pages/MedicalRecords';
import ProfileSettings from './pages/ProfileSettings';


export default function App() {
  const [userRole, setUserRole] = useState('patient'); // 'patient' | 'doctor'

  return (
    <div className="app-layout">
      <Sidebar userRole={userRole} setUserRole={setUserRole} />
      <div className="main-content">
        <Header userRole={userRole} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient-dashboard" element={<PatientDashboard />} />
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/doctors" element={<DoctorDirectory />} />
            <Route path="/book-appointment" element={<AppointmentBooking />} />
            <Route path="/calendar" element={<AppointmentCalendar />} />
            <Route path="/consultation" element={<VirtualConsultation />} />
            <Route path="/prescription" element={<EPrescription />} />
            <Route path="/records" element={<MedicalRecords />} />
            <Route path="/profile" element={<ProfileSettings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
