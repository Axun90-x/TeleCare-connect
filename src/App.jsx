import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';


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
