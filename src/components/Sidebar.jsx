import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home, LayoutDashboard, Stethoscope, Users, Calendar,
  CalendarDays, Video, FileText, FolderOpen, Settings,
  Activity, LogOut, ChevronDown
} from 'lucide-react';

const patientNav = [
  { label: 'Overview', items: [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/patient-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
  ]},
  { label: 'Care', items: [
    { to: '/doctors', icon: Users, label: 'Find Doctors' },
    { to: '/book-appointment', icon: Calendar, label: 'Book Appointment' },
    { to: '/calendar', icon: CalendarDays, label: 'My Calendar' },
    { to: '/consultation', icon: Video, label: 'Virtual Consultation' },
  ]},
  { label: 'Records', items: [
    { to: '/records', icon: FolderOpen, label: 'Medical Records' },
    { to: '/prescription', icon: FileText, label: 'Prescriptions' },
  ]},
  { label: 'Account', items: [
    { to: '/profile', icon: Settings, label: 'Profile & Settings' },
  ]},
];

const doctorNav = [
  { label: 'Overview', items: [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/doctor-dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
  ]},
  { label: 'Practice', items: [
    { to: '/calendar', icon: CalendarDays, label: 'Schedule' },
    { to: '/consultation', icon: Video, label: 'Consultation Room' },
    { to: '/prescription', icon: FileText, label: 'E-Prescription' },
  ]},
  { label: 'Patients', items: [
    { to: '/records', icon: FolderOpen, label: 'Patient Records' },
    { to: '/doctors', icon: Users, label: 'Staff Directory' },
  ]},
  { label: 'Account', items: [
    { to: '/profile', icon: Settings, label: 'Profile & Settings' },
  ]},
];

export default function Sidebar({ userRole, setUserRole }) {
  const navigate = useNavigate();
  const nav = userRole === 'doctor' ? doctorNav : patientNav;

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Activity size={22} color="#fff" />
        </div>
        <div className="sidebar-logo-text">
          <h1>TeleCare</h1>
          <span>Connect Platform</span>
        </div>
      </div>

      <div className="sidebar-nav">
        {nav.map((section) => (
          <div key={section.label}>
            <div className="nav-section-label">{section.label}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        {/* Role switcher */}
        <div style={{
          background: 'rgba(255,255,255,0.06)', borderRadius: 10,
          padding: '12px', marginBottom: 12,
        }}>
          <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Switch View
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              onClick={() => { setUserRole('patient'); navigate('/patient-dashboard'); }}
              style={{
                flex: 1, padding: '6px 8px', borderRadius: 7, border: 'none',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
                background: userRole === 'patient' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                color: userRole === 'patient' ? '#fff' : '#94a3b8',
                transition: 'all 0.2s',
              }}
            >Patient</button>
            <button
              onClick={() => { setUserRole('doctor'); navigate('/doctor-dashboard'); }}
              style={{
                flex: 1, padding: '6px 8px', borderRadius: 7, border: 'none',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
                background: userRole === 'doctor' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                color: userRole === 'doctor' ? '#fff' : '#94a3b8',
                transition: 'all 0.2s',
              }}
            >Doctor</button>
          </div>
        </div>

        <button className="nav-link" style={{ width: '100%', border: 'none', cursor: 'pointer', background: 'none' }}>
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </nav>
  );
}
