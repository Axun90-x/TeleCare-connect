import React, { useState } from 'react';
import {
  User, Mail, Phone, MapPin, Shield, Bell, Moon, Globe,
  Camera, Save, Edit2, Lock, Eye, EyeOff, CheckCircle,
  Smartphone, AlertCircle, ChevronRight, Activity,
} from 'lucide-react';
import { currentPatient } from '../data/dummyData';

const sections = ['Personal Info', 'Security', 'Notifications', 'Preferences', 'Privacy'];

export default function ProfileSettings() {
  const [activeSection, setActiveSection] = useState('Personal Info');
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifs, setNotifs] = useState({
    appointments: true, prescriptions: true, lab: true, marketing: false, sms: true, email: true,
  });

  const [form, setForm] = useState({
    name: currentPatient.name,
    email: currentPatient.email,
    phone: currentPatient.phone,
    address: currentPatient.address,
    emergencyContact: currentPatient.emergencyContact,
    insurance: currentPatient.insurance,
    bloodType: currentPatient.bloodType,
    gender: currentPatient.gender,
  });

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Profile & Settings</div>
          <div className="page-subtitle">Manage your account and preferences</div>
        </div>
        {saved && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--success-bg)', padding: '10px 18px', borderRadius: 10 }}>
            <CheckCircle size={18} color="var(--success)" />
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--success)' }}>Changes saved!</span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24, alignItems: 'start' }}>
        {/* Sidebar nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Avatar Card */}
          <div className="card" style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto 12px' }}>
              <div className="avatar avatar-xl bg-purple" style={{ margin: '0 auto' }}>{currentPatient.avatar}</div>
              <button style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 28, height: 28, borderRadius: '50%',
                background: 'var(--primary)', border: '2px solid #fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}>
                <Camera size={13} color="#fff" />
              </button>
            </div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{currentPatient.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Patient · ID: {currentPatient.id}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Member since {currentPatient.memberSince}</div>
          </div>

          {sections.map(s => (
            <button
              key={s}
              className={`nav-link ${activeSection === s ? 'active' : ''}`}
              style={{
                width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
                background: activeSection === s ? 'var(--primary-bg)' : 'var(--bg-card)',
                color: activeSection === s ? 'var(--primary)' : 'var(--text-secondary)',
                borderRadius: 10, border: `1px solid ${activeSection === s ? 'var(--primary)' : 'var(--border)'}`,
                padding: '11px 16px', fontFamily: 'inherit',
              }}
              onClick={() => setActiveSection(s)}
            >
              <ChevronRight size={15} style={{ opacity: activeSection === s ? 1 : 0 }} />
              {s}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div>
          {activeSection === 'Personal Info' && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{ fontWeight: 700, fontSize: 17 }}>Personal Information</div>
                {!editing ? (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
                    <Edit2 size={14} /> Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditing(false)}>Cancel</button>
                    <button className="btn btn-primary btn-sm" onClick={handleSave}><Save size={14} /> Save</button>
                  </div>
                )}
              </div>

              <div className="grid-2" style={{ gap: 20 }}>
                {[
                  { label: 'Full Name', field: 'name', icon: User },
                  { label: 'Email Address', field: 'email', icon: Mail },
                  { label: 'Phone Number', field: 'phone', icon: Phone },
                  { label: 'Blood Type', field: 'bloodType', icon: Activity },
                  { label: 'Gender', field: 'gender', icon: User },
                  { label: 'Insurance', field: 'insurance', icon: Shield },
                ].map(({ label, field, icon: Icon }) => (
                  <div key={field} className="form-group">
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Icon size={13} /> {label}
                    </label>
                    <input
                      className="form-input"
                      value={form[field]}
                      onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                      disabled={!editing}
                      style={{ background: editing ? 'var(--bg)' : 'var(--border-light)', cursor: editing ? 'text' : 'default' }}
                    />
                  </div>
                ))}
              </div>

              <div className="form-group" style={{ marginTop: 20 }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={13} /> Address
                </label>
                <input className="form-input" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} disabled={!editing} style={{ background: editing ? 'var(--bg)' : 'var(--border-light)' }} />
              </div>

              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Emergency Contact</label>
                <input className="form-input" value={form.emergencyContact} onChange={e => setForm(f => ({ ...f, emergencyContact: e.target.value }))} disabled={!editing} style={{ background: editing ? 'var(--bg)' : 'var(--border-light)' }} />
              </div>

              <div className="divider" />
              <div>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Medical Information</div>
                <div className="grid-2">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Conditions</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {currentPatient.conditions.map(c => <span key={c} className="tag tag-orange">{c}</span>)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Allergies</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {currentPatient.allergies.map(a => <span key={a} className="tag tag-red">{a}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'Security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 20 }}>Change Password</div>
                {['Current Password', 'New Password', 'Confirm New Password'].map((label, i) => (
                  <div key={label} className="form-group" style={{ marginBottom: 16 }}>
                    <label className="form-label">{label}</label>
                    <div style={{ position: 'relative' }}>
                      <input className="form-input w-full" type={showPass ? 'text' : 'password'} placeholder="••••••••" />
                      <button onClick={() => setShowPass(v => !v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                ))}
                <button className="btn btn-primary"><Lock size={15} /> Update Password</button>
              </div>

              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Two-Factor Authentication</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', background: 'var(--bg)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div className="bg-blue" style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700 }}>Authenticator App</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Use Google or Authy authenticator</div>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-sm">Enable</button>
                </div>
              </div>

              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Active Sessions</div>
                {[
                  { device: 'Chrome on Windows 11', location: 'San Francisco, CA', current: true, time: 'Now' },
                  { device: 'Safari on iPhone 15', location: 'San Francisco, CA', current: false, time: '2 hours ago' },
                ].map(session => (
                  <div key={session.device} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <div className="bg-indigo" style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Globe size={16} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{session.device}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{session.location} · {session.time}</div>
                      </div>
                    </div>
                    {session.current ? <span className="tag tag-green">Current</span> : <button className="btn btn-danger btn-sm">Revoke</button>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'Notifications' && (
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 20 }}>Notification Preferences</div>
              {[
                { key: 'appointments', label: 'Appointment Reminders', desc: 'Get notified before upcoming appointments', icon: Bell },
                { key: 'prescriptions', label: 'Prescription Alerts', desc: 'Notifications for prescription refills and updates', icon: AlertCircle },
                { key: 'lab', label: 'Lab Results', desc: 'Get notified when new lab results are available', icon: Activity },
                { key: 'marketing', label: 'Health Tips & Promotions', desc: 'General health tips and platform updates', icon: Bell },
              ].map(({ key, label, desc, icon: Icon }) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div className="bg-blue" style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))}
                    style={{
                      width: 48, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                      background: notifs[key] ? 'var(--primary)' : 'var(--border)',
                      position: 'relative', transition: 'background 0.2s',
                    }}
                  >
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%', background: '#fff',
                      position: 'absolute', top: 3,
                      left: notifs[key] ? 25 : 3, transition: 'left 0.2s',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    }} />
                  </button>
                </div>
              ))}

              <div style={{ marginTop: 20 }}>
                <div style={{ fontWeight: 700, marginBottom: 14 }}>Delivery Channels</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {['email', 'sms'].map(ch => (
                    <button
                      key={ch}
                      onClick={() => setNotifs(n => ({ ...n, [ch]: !n[ch] }))}
                      className={`btn ${notifs[ch] ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      {notifs[ch] ? <CheckCircle size={15} /> : null}
                      {ch.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'Preferences' && (
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 20 }}>App Preferences</div>
              {[
                {
                  label: 'Dark Mode',
                  desc: 'Switch to dark theme for better viewing at night',
                  icon: Moon,
                  value: darkMode,
                  toggle: () => setDarkMode(v => !v),
                },
                {
                  label: 'Language',
                  desc: 'English (United States)',
                  icon: Globe,
                  value: null,
                  extra: <select className="form-select" style={{ width: 'auto' }}><option>English (US)</option><option>Spanish</option><option>French</option></select>,
                },
              ].map(({ label, desc, icon: Icon, value, toggle, extra }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div className="bg-purple" style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
                    </div>
                  </div>
                  {extra || (
                    <button
                      onClick={toggle}
                      style={{
                        width: 48, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                        background: value ? 'var(--primary)' : 'var(--border)', position: 'relative', transition: 'background 0.2s',
                      }}
                    >
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%', background: '#fff',
                        position: 'absolute', top: 3, left: value ? 25 : 3,
                        transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                      }} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeSection === 'Privacy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Data & Privacy</div>
                {[
                  { label: 'Share data with researchers (anonymized)', desc: 'Help improve healthcare outcomes' },
                  { label: 'Allow appointment analytics', desc: 'Used to improve scheduling' },
                  { label: 'Third-party health app integration', desc: 'Connect apps like Apple Health' },
                ].map(({ label, desc }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
                    </div>
                    <input type="checkbox" defaultChecked style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
                  </div>
                ))}
              </div>
              <div className="card" style={{ border: '1px solid var(--danger)', background: 'var(--danger-bg)' }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--danger)', marginBottom: 10 }}>Danger Zone</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
                  Permanently delete your account and all associated data. This action cannot be undone.
                </div>
                <button className="btn btn-danger btn-sm">Delete Account</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
