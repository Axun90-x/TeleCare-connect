import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, Video, Heart, Activity, TrendingUp,
  TrendingDown, Minus, ArrowRight, Clock, FileText,
  Pill, ChevronRight, Bell, Droplets, Scale,
} from 'lucide-react';
import { currentPatient, appointments, vitals, medicalRecords } from '../data/dummyData';

const vitalIcons = { heart: Heart, activity: Activity, droplets: Droplets, scale: Scale };

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const upcoming = appointments.filter(a => a.status === 'upcoming');
  const completed = appointments.filter(a => a.status === 'completed');
  const shown = activeTab === 'upcoming' ? upcoming : completed;

  return (
    <div className="fade-up">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Good morning, {currentPatient.name.split(' ')[0]} 👋</div>
          <div className="page-subtitle">Here's your health overview for today</div>
        </div>
        <Link to="/book-appointment" className="btn btn-primary">
          <Calendar size={16} /> Book Appointment
        </Link>
      </div>

      {/* Vitals Row */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {vitals.map(v => {
          const Icon = vitalIcons[v.icon] || Activity;
          const TrendIcon = v.trend === 'up' ? TrendingUp : v.trend === 'down' ? TrendingDown : Minus;
          return (
            <div key={v.label} className="stat-card card-hover">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className={`stat-icon ${
                  v.status === 'normal' ? 'bg-green' : v.status === 'borderline' ? 'bg-orange' : 'bg-red'
                }`} style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 0 }}>
                  <Icon size={20} />
                </div>
                <TrendIcon size={16} color={v.trend === 'up' ? '#ef4444' : v.trend === 'down' ? '#10b981' : '#94a3b8'} />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span className="stat-value">{v.value}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.unit}</span>
                </div>
                <div className="stat-label">{v.label}</div>
                <div className={`tag mt-8 ${v.status === 'normal' ? 'tag-green' : v.status === 'borderline' ? 'tag-yellow' : 'tag-red'}`}>
                  {v.status}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-2" style={{ marginBottom: 28, alignItems: 'start' }}>
        {/* Appointments */}
        <div className="card">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div>
              <div className="section-title">Appointments</div>
            </div>
            <div className="tabs" style={{ flex: 'none' }}>
              <button className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`} onClick={() => setActiveTab('upcoming')}>
                Upcoming
              </button>
              <button className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`} onClick={() => setActiveTab('past')}>
                Past
              </button>
            </div>
          </div>
          {shown.length === 0 && <div className="empty-state"><div>No appointments found</div></div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {shown.map(apt => (
              <div key={apt.id} style={{
                display: 'flex', gap: 14, padding: 14,
                background: 'var(--bg)', borderRadius: 10,
                border: '1px solid var(--border)',
              }}>
                <div className={`avatar avatar-md bg-${apt.color}`}>{apt.doctorAvatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{apt.doctorName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{apt.specialty}</div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <Calendar size={12} /> {apt.date}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <Clock size={12} /> {apt.time}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <Video size={12} /> {apt.type}
                    </span>
                  </div>
                </div>
                <div>
                  <span className={`status-pill status-${apt.status}`}>
                    {apt.status}
                  </span>
                  {apt.status === 'upcoming' && (
                    <div style={{ marginTop: 8 }}>
                      <Link to="/consultation" className="btn btn-primary btn-sm">Join</Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Link to="/calendar" className="btn btn-secondary w-full" style={{ marginTop: 16, justifyContent: 'center' }}>
            View Calendar <ArrowRight size={14} />
          </Link>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Quick links */}
          <div className="card">
            <div className="section-title" style={{ marginBottom: 16 }}>Quick Actions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: FileText, label: 'View Prescriptions', to: '/prescription', color: 'blue' },
                { icon: Activity, label: 'Medical Records', to: '/records', color: 'green' },
                { icon: Video, label: 'Join Consultation', to: '/consultation', color: 'purple' },
                { icon: Bell, label: 'Appointment Reminders', to: '/calendar', color: 'orange' },
              ].map(({ icon: Icon, label, to, color }) => (
                <Link key={label} to={to} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                  background: 'var(--bg)', borderRadius: 10,
                  border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--text-primary)',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div className={`bg-${color}`} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
                  <ChevronRight size={16} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Medications */}
          <div className="card">
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Active Medications</div>
              <Link to="/prescription" className="btn btn-secondary btn-sm">View All</Link>
            </div>
            {currentPatient.medications.map(med => (
              <div key={med.name} style={{
                display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0',
                borderBottom: '1px solid var(--border-light)',
              }}>
                <div className="bg-green" style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Pill size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{med.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{med.dose}</span></div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{med.frequency}</div>
                </div>
                <span className="tag tag-green">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Records */}
      <div className="card">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <div className="section-title">Recent Medical Records</div>
          <Link to="/records" className="btn btn-secondary btn-sm">View All <ArrowRight size={14} /></Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {medicalRecords.slice(0, 3).map(rec => (
            <div key={rec.id} style={{
              display: 'flex', gap: 14, alignItems: 'center', padding: 14,
              background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)',
            }}>
              <div className="bg-indigo" style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{rec.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{rec.doctor} · {rec.date}</div>
              </div>
              <span className={`status-pill status-${rec.status.toLowerCase()}`}>{rec.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
