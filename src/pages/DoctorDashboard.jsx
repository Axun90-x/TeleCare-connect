import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Calendar, Clock, Video, FileText, TrendingUp,
  Star, ChevronRight, Activity, AlertCircle, CheckCircle,
  ArrowRight, Bell, Stethoscope,
} from 'lucide-react';
import { currentDoctor, doctorAppointments } from '../data/dummyData';

const statsData = [
  { label: 'Total Patients', value: '1,247', change: '+12%', up: true, icon: Users, color: 'blue' },
  { label: "Today's Appointments", value: '8', change: '3 remaining', up: null, icon: Calendar, color: 'green' },
  { label: 'Avg. Rating', value: '4.9', change: '312 reviews', up: null, icon: Star, color: 'orange' },
  { label: 'Pending RX', value: '3', change: 'Need review', up: null, icon: FileText, color: 'purple' },
];

export default function DoctorDashboard() {
  const [selectedApt, setSelectedApt] = useState(null);

  const statusColor = s => s === 'upcoming' ? 'blue' : s === 'completed' ? 'green' : s === 'in-progress' ? 'orange' : 'red';

  return (
    <div className="fade-up">
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Welcome, {currentDoctor.name} 🩺</div>
          <div className="page-subtitle">{currentDoctor.specialty} · {currentDoctor.hospital}</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/consultation" className="btn btn-primary"><Video size={16} /> Start Consultation</Link>
          <Link to="/prescription" className="btn btn-secondary"><FileText size={16} /> New RX</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {statsData.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="stat-card card-hover">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className={`bg-${s.color}`} style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} />
                </div>
                {s.up !== null && (
                  <span style={{ fontSize: 12, fontWeight: 700, color: s.up ? 'var(--success)' : 'var(--danger)', background: s.up ? 'var(--success-bg)' : 'var(--danger-bg)', padding: '2px 8px', borderRadius: 20 }}>
                    {s.change}
                  </span>
                )}
              </div>
              <div style={{ marginTop: 16 }}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                {s.up === null && (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{s.change}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: 28 }}>
        {/* Today's Schedule */}
        <div className="card">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div className="section-title">Today's Schedule</div>
            <Link to="/calendar" className="btn btn-secondary btn-sm">Full Calendar</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {doctorAppointments.filter(a => a.date === '2026-11-25').map(apt => (
              <div
                key={apt.id}
                onClick={() => setSelectedApt(apt)}
                style={{
                  display: 'flex', gap: 14, padding: 14,
                  background: selectedApt?.id === apt.id ? 'var(--primary-bg)' : 'var(--bg)',
                  borderRadius: 10, border: `1px solid ${selectedApt?.id === apt.id ? 'var(--primary)' : 'var(--border)'}`,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                <div className={`avatar avatar-md bg-${apt.priority === 'high' ? 'orange' : 'blue'}`}>{apt.patientAvatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{apt.patientName}</div>
                    {apt.priority === 'high' && <span className="tag tag-red" style={{ fontSize: 11 }}>Urgent</span>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    Age {apt.age} · {apt.condition}
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} /> {apt.time}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Video size={12} /> {apt.type}
                    </span>
                  </div>
                </div>
                <span className={`status-pill status-${apt.status}`}>{apt.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Detail Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {selectedApt ? (
            <div className="card">
              <div style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
                <div className="avatar avatar-lg bg-blue">{selectedApt.patientAvatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>{selectedApt.patientName}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Age {selectedApt.age}</div>
                  <span className={`status-pill mt-8 status-${selectedApt.status}`}>{selectedApt.status}</span>
                </div>
              </div>
              <div className="divider" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                {[
                  { label: 'Appointment Time', val: selectedApt.time },
                  { label: 'Visit Type', val: selectedApt.type },
                  { label: 'Date', val: selectedApt.date },
                  { label: 'Priority', val: selectedApt.priority },
                ].map(({ label, val }) => (
                  <div key={label} style={{ background: 'var(--bg)', padding: '10px 14px', borderRadius: 10 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, textTransform: 'capitalize' }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'var(--bg)', padding: '12px 14px', borderRadius: 10, marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Reason</div>
                <div style={{ fontSize: 14 }}>{selectedApt.condition}</div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <Link to="/consultation" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <Video size={16} /> Join Call
                </Link>
                <Link to="/prescription" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                  <FileText size={16} /> Write RX
                </Link>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '40px 24px', color: 'var(--text-muted)' }}>
              <Stethoscope size={40} style={{ opacity: 0.3, margin: '0 auto 12px' }} />
              <div style={{ fontWeight: 600 }}>Select an appointment</div>
              <div style={{ fontSize: 13 }}>Click any appointment to view patient details</div>
            </div>
          )}

          {/* Pending Prescriptions */}
          <div className="card">
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Pending Prescriptions</div>
              <span className="tag tag-red">3 pending</span>
            </div>
            {['Maria Garcia - Metformin 500mg', 'David Lee - Lisinopril 10mg', 'Emma Wilson - Atorvastatin 20mg'].map(rx => (
              <div key={rx} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0',
                borderBottom: '1px solid var(--border-light)',
              }}>
                <AlertCircle size={16} color="var(--warning)" />
                <span style={{ flex: 1, fontSize: 13 }}>{rx}</span>
                <Link to="/prescription" className="btn btn-secondary btn-sm">Review</Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity chart placeholder */}
      <div className="card">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <div className="section-title">Patient Activity This Month</div>
          <div style={{ display: 'flex', gap: 12 }}>
            <span className="tag tag-blue">Consultations: 48</span>
            <span className="tag tag-green">Prescriptions: 31</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, padding: '0 8px' }}>
          {[65,80,45,90,55,70,88,60,75,95,50,80,100,72,85,60,78,92,65,88,45,70,55,80,95,60,75,88,65,78].map((h,i) => (
            <div key={i} style={{
              flex: 1, background: i % 7 === 0 ? 'var(--accent)' : 'var(--primary)',
              borderRadius: '4px 4px 0 0', height: `${h}%`, opacity: 0.7 + (i % 3) * 0.1,
              minWidth: 6,
            }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
          <span>Nov 1</span><span>Nov 10</span><span>Nov 20</span><span>Nov 30</span>
        </div>
      </div>
    </div>
  );
}
