import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, Clock, Video, Star, CheckCircle, ChevronRight, ArrowLeft, ArrowRight,
  User, FileText, Video as VideoIcon, MessageCircle,
} from 'lucide-react';
import { doctors, timeSlots } from '../data/dummyData';

const steps = ['Choose Doctor', 'Pick Date & Time', 'Visit Details', 'Confirm'];

const consultTypes = [
  { id: 'video', icon: Video, label: 'Video Call', desc: 'Face-to-face HD video consultation', price: 0 },
  { id: 'chat', icon: MessageCircle, label: 'Chat Consult', desc: 'Text-based consultation with doctor', price: -20 },
];

const unavailable = ['9:30 AM', '11:00 AM', '2:30 PM', '4:00 PM'];

export default function AppointmentBooking() {
  const [step, setStep] = useState(0);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultType, setConsultType] = useState('video');
  const [reason, setReason] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const minDate = '2026-11-25';
  const selectedDoctor = doctors.find(d => d.id === selectedDoc);

  const canNext = () => {
    if (step === 0) return !!selectedDoc;
    if (step === 1) return !!selectedDate && !!selectedTime;
    if (step === 2) return !!reason;
    return true;
  };

  if (confirmed) {
    return (
      <div className="fade-up" style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', paddingTop: 60 }}>
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: 'var(--success-bg)', margin: '0 auto 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <CheckCircle size={48} color="var(--success)" />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Appointment Booked!</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 32 }}>
          Your appointment with {selectedDoctor?.name} has been confirmed.
        </p>
        <div className="card" style={{ textAlign: 'left', marginBottom: 24 }}>
          {[
            { label: 'Doctor', val: selectedDoctor?.name },
            { label: 'Date', val: selectedDate },
            { label: 'Time', val: selectedTime },
            { label: 'Type', val: consultType === 'video' ? 'Video Call' : 'Chat Consult' },
            { label: 'Reason', val: reason },
          ].map(({ label, val }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</span>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{val}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/calendar" className="btn btn-primary">View Calendar</Link>
          <Link to="/patient-dashboard" className="btn btn-secondary">Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up">
      <div className="page-header">
        <div className="page-title">Book an Appointment</div>
        <div className="page-subtitle">Schedule a consultation with a specialist</div>
      </div>

      {/* Step indicator */}
      <div className="card" style={{ marginBottom: 32, padding: '20px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', border: '2px solid',
                  borderColor: i <= step ? 'var(--primary)' : 'var(--border)',
                  background: i < step ? 'var(--primary)' : i === step ? 'var(--primary-bg)' : 'var(--bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 14,
                  color: i < step ? '#fff' : i === step ? 'var(--primary)' : 'var(--text-muted)',
                  transition: 'all 0.3s',
                }}>
                  {i < step ? <CheckCircle size={18} color="#fff" /> : i + 1}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: i === step ? 'var(--primary)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? 'var(--primary)' : 'var(--border)', margin: '0 8px', marginBottom: 24, transition: 'background 0.3s' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step 0 – Choose Doctor */}
      {step === 0 && (
        <div className="fade-up">
          <div className="section-title" style={{ marginBottom: 16 }}>Select a Doctor</div>
          <div className="grid-auto">
            {doctors.map(doc => (
              <div
                key={doc.id}
                className="card card-hover"
                onClick={() => setSelectedDoc(doc.id)}
                style={{
                  cursor: 'pointer',
                  border: `2px solid ${selectedDoc === doc.id ? 'var(--primary)' : 'var(--border)'}`,
                  background: selectedDoc === doc.id ? 'var(--primary-bg)' : 'var(--bg-card)',
                }}
              >
                <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  <div className={`avatar avatar-lg bg-${doc.color}`}>{doc.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{doc.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{doc.specialty}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{doc.rating}</span>
                    </div>
                  </div>
                  {selectedDoc === doc.id && (
                    <CheckCircle size={22} color="var(--primary)" style={{ marginLeft: 'auto' }} />
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>{doc.nextAvailable}</span>
                  <span style={{ fontWeight: 800, color: 'var(--primary)' }}>\$${doc.fee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 1 – Pick Date & Time */}
      {step === 1 && (
        <div className="fade-up">
          <div className="grid-2">
            <div className="card">
              <div className="section-title" style={{ marginBottom: 16 }}>Select Date</div>
              <input
                type="date"
                className="form-input w-full"
                min={minDate}
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                style={{ fontSize: 16, padding: '14px' }}
              />
              {selectedDate && (
                <div style={{ marginTop: 16, padding: '12px 14px', background: 'var(--primary-bg)', borderRadius: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>
                    Selected: {new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              )}
            </div>
            <div className="card">
              <div className="section-title" style={{ marginBottom: 16 }}>Choose Time Slot</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {timeSlots.map(t => {
                  const busy = unavailable.includes(t);
                  return (
                    <button key={t}
                      disabled={busy}
                      onClick={() => setSelectedTime(t)}
                      style={{
                        padding: '10px 8px', borderRadius: 10, border: '1.5px solid',
                        borderColor: selectedTime === t ? 'var(--primary)' : busy ? 'var(--border)' : 'var(--border)',
                        background: selectedTime === t ? 'var(--primary)' : busy ? 'var(--border-light)' : 'var(--bg)',
                        color: selectedTime === t ? '#fff' : busy ? 'var(--text-muted)' : 'var(--text-primary)',
                        fontSize: 13, fontWeight: 600, cursor: busy ? 'not-allowed' : 'pointer',
                        textDecoration: busy ? 'line-through' : 'none',
                        transition: 'all 0.2s',
                      }}
                    >{t}</button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 12 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><div style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--primary)' }} /> Available</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><div style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--border-light)', border: '1px solid var(--border)' }} /> Booked</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 – Visit Details */}
      {step === 2 && (
        <div className="fade-up">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card">
                <div className="section-title" style={{ marginBottom: 16 }}>Consultation Type</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {consultTypes.map(ct => {
                    const Icon = ct.icon;
                    return (
                      <div
                        key={ct.id}
                        onClick={() => setConsultType(ct.id)}
                        style={{
                          display: 'flex', gap: 14, padding: 14, borderRadius: 12, cursor: 'pointer',
                          border: `2px solid ${consultType === ct.id ? 'var(--primary)' : 'var(--border)'}`,
                          background: consultType === ct.id ? 'var(--primary-bg)' : 'var(--bg)',
                          transition: 'all 0.2s',
                        }}
                      >
                        <div className={`bg-${consultType === ct.id ? 'blue' : 'indigo'}`} style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={20} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700 }}>{ct.label}</div>
                          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{ct.desc}</div>
                        </div>
                        {consultType === ct.id && <CheckCircle size={22} color="var(--primary)" />}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="card">
                <div className="section-title" style={{ marginBottom: 16 }}>Visit Details</div>
                <div className="form-group" style={{ marginBottom: 16 }}>
                  <label className="form-label">Reason for Visit *</label>
                  <input className="form-input" placeholder="e.g., Chest pain, Follow-up, Routine check-up" value={reason} onChange={e => setReason(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Current Symptoms</label>
                  <textarea className="form-textarea" placeholder="Describe your symptoms in detail..." value={symptoms} onChange={e => setSymptoms(e.target.value)} rows={4} />
                </div>
              </div>
            </div>
            {selectedDoctor && (
              <div className="card">
                <div className="section-title" style={{ marginBottom: 16 }}>Appointment Summary</div>
                <div style={{ display: 'flex', gap: 12, padding: 14, background: 'var(--bg)', borderRadius: 12, marginBottom: 16 }}>
                  <div className={`avatar avatar-lg bg-${selectedDoctor.color}`}>{selectedDoctor.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{selectedDoctor.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{selectedDoctor.specialty}</div>
                  </div>
                </div>
                {[
                  { label: 'Date', val: selectedDate || '—' },
                  { label: 'Time', val: selectedTime || '—' },
                  { label: 'Type', val: consultType === 'video' ? 'Video Call' : 'Chat Consult' },
                  { label: 'Consultation Fee', val: `\$${selectedDoctor.fee}` },
                ].map(({ label, val }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{label}</span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', marginTop: 4 }}>
                  <span style={{ fontWeight: 700 }}>Total</span>
                  <span style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>\$${selectedDoctor.fee}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 3 – Confirm */}
      {step === 3 && selectedDoctor && (
        <div className="fade-up" style={{ maxWidth: 520, margin: '0 auto' }}>
          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div className={`avatar avatar-xl bg-${selectedDoctor.color}`} style={{ margin: '0 auto 12px' }}>{selectedDoctor.avatar}</div>
              <div style={{ fontWeight: 800, fontSize: 20 }}>{selectedDoctor.name}</div>
              <div style={{ color: 'var(--text-muted)' }}>{selectedDoctor.specialty}</div>
            </div>
            <div className="divider" />
            {[
              { label: 'Date', val: selectedDate },
              { label: 'Time', val: selectedTime },
              { label: 'Consultation Type', val: consultType === 'video' ? 'Video Call' : 'Chat Consult' },
              { label: 'Reason', val: reason },
              { label: 'Fee', val: `\$${selectedDoctor.fee}` },
            ].map(({ label, val }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{label}</span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{val}</span>
              </div>
            ))}
            <div style={{ marginTop: 24, padding: 14, background: 'var(--primary-bg)', borderRadius: 10, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              By confirming, you agree to our telehealth consultation terms. A confirmation email will be sent to your registered address.
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
        <button
          className="btn btn-secondary"
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
          style={{ opacity: step === 0 ? 0.4 : 1 }}
        >
          <ArrowLeft size={16} /> Back
        </button>
        {step < steps.length - 1 ? (
          <button
            className="btn btn-primary"
            onClick={() => setStep(s => s + 1)}
            disabled={!canNext()}
            style={{ opacity: canNext() ? 1 : 0.5 }}
          >
            Continue <ArrowRight size={16} />
          </button>
        ) : (
          <button className="btn btn-success btn-lg" onClick={() => setConfirmed(true)}>
            <CheckCircle size={18} /> Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}
