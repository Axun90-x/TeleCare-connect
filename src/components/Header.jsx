import React, { useState } from 'react';
import { Search, Bell, Settings, ChevronDown } from 'lucide-react';
import { currentPatient, currentDoctor, notifications } from '../data/dummyData';

export default function Header({ userRole }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const user = userRole === 'doctor' ? currentDoctor : currentPatient;
  const unread = notifications.filter(n => !n.read).length;

  return (
    <header className="header">
      <div className="header-search">
        <Search size={16} />
        <input placeholder="Search doctors, appointments, records..." />
      </div>

      <div className="header-actions">
        {/* Notifications */}
        <div className="dropdown">
          <button className="icon-btn" onClick={() => { setShowNotif(v => !v); setShowUser(false); }}>
            <Bell size={18} />
            {unread > 0 && <span className="badge">{unread}</span>}
          </button>
          {showNotif && (
            <div className="dropdown-menu" style={{ width: 320, right: 0 }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Notifications</span>
                <span style={{ fontSize: 12, color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Mark all read</span>
              </div>
              {notifications.map(n => (
                <div key={n.id} className="dropdown-item" style={{ gap: 10, alignItems: 'flex-start', padding: '12px 16px', background: n.read ? 'transparent' : 'var(--primary-bg)' }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50', flexShrink: 0,
                    marginTop: 5,
                    background: n.read ? 'transparent' : 'var(--primary)',
                  }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4 }}>{n.message}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="dropdown">
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '4px 8px', borderRadius: 10, transition: 'background 0.2s' }}
            onClick={() => { setShowUser(v => !v); setShowNotif(false); }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--border-light)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div
              className={`user-avatar avatar avatar-md ${userRole === 'doctor' ? 'bg-blue' : 'bg-purple'}`}
            >
              {user.avatar}
            </div>
            <div style={{ lineHeight: 1.3 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>
                {userRole === 'doctor' ? user.specialty : 'Patient'}
              </div>
            </div>
            <ChevronDown size={14} color="var(--text-muted)" />
          </div>
          {showUser && (
            <div className="dropdown-menu">
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{user.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
              </div>
              <div className="dropdown-item"><Settings size={15} /> Settings</div>
              <div className="dropdown-item" style={{ color: 'var(--danger)' }}>Sign out</div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
