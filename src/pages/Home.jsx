import React from 'react';
import { Link } from 'react-router-dom';
import {
  Video, Calendar, FileText, Users, Shield, Clock,
  Star, ArrowRight, CheckCircle, Heart, Activity,
  Stethoscope, Award, Globe
} from 'lucide-react';
import { doctors } from '../data/dummyData';

const features = [
  { icon: Video, title: 'HD Video Consultations', desc: 'Crystal-clear video calls with top specialists from your home.', color: 'blue' },
  { icon: Calendar, title: 'Smart Scheduling', desc: 'Book appointments instantly, with real-time availability.', color: 'green' },
  { icon: FileText, title: 'Digital Prescriptions', desc: 'Receive e-prescriptions securely, delivered to any pharmacy.', color: 'purple' },
  { icon: Shield, title: 'Secure & Private', desc: 'HIPAA-compliant platform with end-to-end encrypted data.', color: 'teal' },
  { icon: Clock, title: '24/7 Availability', desc: 'Access care anytime — nights, weekends, and holidays.', color: 'orange' },
  { icon: Globe, title: 'Multi-Specialty Network', desc: 'Hundreds of verified specialists across 30+ specialties.', color: 'pink' },
];

const stats = [
  { value: '50K+', label: 'Patients Served' },
  { value: '1,200+', label: 'Verified Doctors' },
  { value: '30+', label: 'Specialties' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function Home() {
  return (
    <div className="fade-up">
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0c4a6e 100%)',
        borderRadius: 20, padding: '64px 48px', marginBottom: 32,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(37,99,235,0.15)' }} />
        <div style={{ position: 'absolute', bottom: -40, left: 200, width: 200, height: 200, borderRadius: '50%', background: 'rgba(6,182,212,0.1)' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 600 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(37,99,235,0.3)', borderRadius: 20,
            padding: '6px 14px', marginBottom: 20,
          }}>
            <Activity size={14} color="#60a5fa" />
            <span style={{ fontSize: 13, color: '#93c5fd', fontWeight: 600 }}>Trusted Healthcare Platform</span>
          </div>
          <h1 style={{
            fontSize: 48, fontWeight: 900, color: '#fff',
            lineHeight: 1.15, marginBottom: 20,
          }}>
            Healthcare,{' '}
            <span style={{ background: 'linear-gradient(90deg, #60a5fa, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Wherever You Are
            </span>
          </h1>
          <p style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
            Connect with top-rated doctors via video call. Book appointments, get prescriptions, and manage your health — all in one place.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/book-appointment" className="btn btn-primary btn-lg">
              <Calendar size={18} /> Book Appointment
            </Link>
            <Link to="/doctors" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
              <Users size={18} /> Find a Doctor
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 32, flexWrap: 'wrap' }}>
            {[
              { icon: CheckCircle, text: 'No insurance required' },
              { icon: CheckCircle, text: 'Instant confirmation' },
              { icon: CheckCircle, text: 'HIPAA compliant' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon size={16} color="#34d399" />
                <span style={{ fontSize: 13, color: '#94a3b8' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4" style={{ marginBottom: 40 }}>
        {stats.map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
            <div style={{ fontSize: 34, fontWeight: 900, color: 'var(--primary)' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="section-header" style={{ marginBottom: 24 }}>
        <div>
          <div className="section-title">Why TeleCare Connect?</div>
          <div className="section-subtitle">Everything you need for modern healthcare in one platform</div>
        </div>
      </div>
      <div className="grid-3" style={{ marginBottom: 40 }}>
        {features.map(f => (
          <div key={f.title} className="card card-hover" style={{ cursor: 'default' }}>
            <div className={`stat-icon bg-${f.color}`} style={{ width: 52, height: 52, borderRadius: 14, marginBottom: 16 }}>
              <f.icon size={24} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Top Doctors Preview */}
      <div className="section-header" style={{ marginBottom: 24 }}>
        <div>
          <div className="section-title">Top-Rated Specialists</div>
          <div className="section-subtitle">Available for consultations today</div>
        </div>
        <Link to="/doctors" className="btn btn-secondary btn-sm">
          View All <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid-3" style={{ marginBottom: 40 }}>
        {doctors.slice(0, 3).map(doc => (
          <div key={doc.id} className="card card-hover" style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div className={`avatar avatar-lg bg-${doc.color}`}>{doc.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{doc.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{doc.specialty}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{doc.rating}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({doc.reviews} reviews)</span>
                </div>
              </div>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Next available</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--success)' }}>{doc.nextAvailable}</div>
              </div>
              <Link to="/book-appointment" className="btn btn-primary btn-sm">Book</Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
        borderRadius: 16, padding: '36px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
      }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Ready to take charge of your health?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15 }}>Join 50,000+ patients who trust TeleCare Connect for their healthcare needs.</p>
        </div>
        <Link to="/patient-dashboard" className="btn btn-lg" style={{ background: '#fff', color: 'var(--primary)', flexShrink: 0 }}>
          Get Started Free <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
