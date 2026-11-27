import React, { useState } from 'react';
import {
  Mic, MicOff, Video, VideoOff, PhoneOff, MessageCircle,
  Share2, Settings, Users, ChevronRight, Clock, FileText,
  Maximize2, Send, MoreVertical, Shield,
} from 'lucide-react';
import { currentPatient, currentDoctor } from '../data/dummyData';
import { Link } from 'react-router-dom';

const chatMessages = [
  { from: 'doctor', text: 'Hello Alex! I can see you clearly. How are you feeling today?', time: '10:02 AM' },
  { from: 'patient', text: 'Hi Dr. Mitchell! I\'ve been having some dizziness and my blood pressure readings have been a bit high.', time: '10:03 AM' },
  { from: 'doctor', text: 'I see. Have you been taking your Lisinopril regularly? Any other symptoms like headache or chest pain?', time: '10:04 AM' },
  { from: 'patient', text: 'I\'ve been taking it. No chest pain, but occasional mild headaches.', time: '10:05 AM' },
  { from: 'doctor', text: 'Okay. Let me review your recent BP readings. I might adjust your dosage slightly.', time: '10:06 AM' },
];

export default function VirtualConsultation() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [showChat, setShowChat] = useState(true);
  const [showParticipants, setShowParticipants] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(chatMessages);
  const [elapsed, setElapsed] = useState('12:34');
  const [callEnded, setCallEnded] = useState(false);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages(m => [...m, { from: 'patient', text: message, time: 'Now' }]);
    setMessage('');
  };

  if (callEnded) {
    return (
      <div className="fade-up" style={{ maxWidth: 500, margin: '60px auto', textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, background: 'var(--success-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <PhoneOff size={36} color="var(--success)" />
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Consultation Ended</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Duration: {elapsed} · Session with Dr. Mitchell</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/prescription" className="btn btn-primary"><FileText size={16} /> View Prescription</Link>
          <Link to="/patient-dashboard" className="btn btn-secondary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Virtual Consultation Room</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--success)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }} />
              Live
            </span>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>·</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-muted)' }}>
              <Clock size={13} /> {elapsed}
            </span>
            <span className="tag tag-green"><Shield size={11} /> Encrypted</span>
          </div>
        </div>
        <Link to="/prescription" className="btn btn-secondary btn-sm"><FileText size={14} /> Write Prescription</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: showChat ? '1fr 340px' : '1fr', gap: 20 }}>
        {/* Video Area */}
        <div>
          {/* Main video grid */}
          <div style={{
            background: '#0f172a', borderRadius: 16, overflow: 'hidden',
            aspectRatio: '16/9', position: 'relative', marginBottom: 12,
          }}>
            {/* Doctor video (main) */}
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div className="avatar avatar-xl bg-blue" style={{ margin: '0 auto 16px', width: 100, height: 100, fontSize: 32 }}>
                  {currentDoctor.avatar}
                </div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>{currentDoctor.name}</div>
                <div style={{ color: '#64748b', fontSize: 14 }}>{currentDoctor.specialty}</div>
              </div>
            </div>

            {/* Animated background */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'radial-gradient(circle at 30% 60%, rgba(37,99,235,0.08) 0%, transparent 60%), radial-gradient(circle at 70% 30%, rgba(6,182,212,0.06) 0%, transparent 50%)',
            }} />

            {/* Self view */}
            <div style={{
              position: 'absolute', bottom: 16, right: 16,
              width: 160, height: 100, background: '#1e293b',
              borderRadius: 12, border: '2px solid rgba(255,255,255,0.15)',
              overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {camOn ? (
                <div style={{ textAlign: 'center' }}>
                  <div className="avatar avatar-md bg-purple" style={{ margin: '0 auto 6px' }}>{currentPatient.avatar}</div>
                  <div style={{ color: '#94a3b8', fontSize: 11 }}>You</div>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <VideoOff size={24} color="#64748b" />
                  <div style={{ color: '#64748b', fontSize: 11, marginTop: 4 }}>Camera Off</div>
                </div>
              )}
            </div>

            {/* Timer badge */}
            <div style={{
              position: 'absolute', top: 16, left: 16,
              background: 'rgba(0,0,0,0.5)', borderRadius: 8,
              padding: '6px 12px', display: 'flex', gap: 8, alignItems: 'center',
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{elapsed}</span>
            </div>

            {/* Top right: more */}
            <button style={{
              position: 'absolute', top: 16, right: 16,
              background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: 8,
              padding: '6px', cursor: 'pointer', color: '#fff', display: 'flex',
            }}>
              <MoreVertical size={18} />
            </button>
          </div>

          {/* Controls */}
          <div className="card" style={{ padding: '16px 24px' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => setMicOn(v => !v)}
                style={{
                  width: 52, height: 52, borderRadius: '50%', border: 'none', cursor: 'pointer',
                  background: micOn ? 'var(--bg)' : 'var(--danger)',
                  color: micOn ? 'var(--text-secondary)' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s', border: '1px solid var(--border)',
                }}
                title={micOn ? 'Mute' : 'Unmute'}
              >
                {micOn ? <Mic size={22} /> : <MicOff size={22} />}
              </button>

              <button
                onClick={() => setCamOn(v => !v)}
                style={{
                  width: 52, height: 52, borderRadius: '50%', border: 'none', cursor: 'pointer',
                  background: camOn ? 'var(--bg)' : 'var(--danger)',
                  color: camOn ? 'var(--text-secondary)' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s', border: '1px solid var(--border)',
                }}
                title={camOn ? 'Stop Camera' : 'Start Camera'}
              >
                {camOn ? <Video size={22} /> : <VideoOff size={22} />}
              </button>

              <button
                style={{
                  width: 52, height: 52, borderRadius: '50%', border: '1px solid var(--border)', cursor: 'pointer',
                  background: 'var(--bg)', color: 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Share2 size={20} />
              </button>

              <button
                onClick={() => setShowChat(v => !v)}
                style={{
                  width: 52, height: 52, borderRadius: '50%', border: '1px solid var(--border)', cursor: 'pointer',
                  background: showChat ? 'var(--primary-bg)' : 'var(--bg)',
                  color: showChat ? 'var(--primary)' : 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <MessageCircle size={20} />
              </button>

              <button
                style={{
                  width: 52, height: 52, borderRadius: '50%', border: '1px solid var(--border)', cursor: 'pointer',
                  background: 'var(--bg)', color: 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Settings size={20} />
              </button>

              <button
                onClick={() => setCallEnded(true)}
                style={{
                  width: 64, height: 52, borderRadius: 26, border: 'none', cursor: 'pointer',
                  background: '#ef4444', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  fontSize: 13, fontWeight: 700,
                  boxShadow: '0 4px 14px rgba(239,68,68,0.4)',
                }}
              >
                <PhoneOff size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        {showChat && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 580 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
              Session Chat
            </div>
            <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingRight: 4 }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: msg.from === 'patient' ? 'row-reverse' : 'row', gap: 8, alignItems: 'flex-end' }}>
                  <div className={`avatar avatar-sm ${msg.from === 'patient' ? 'bg-purple' : 'bg-blue'}`} style={{ flexShrink: 0 }}>
                    {msg.from === 'patient' ? currentPatient.avatar : currentDoctor.avatar}
                  </div>
                  <div style={{
                    maxWidth: '75%',
                    background: msg.from === 'patient' ? 'var(--primary)' : 'var(--bg)',
                    color: msg.from === 'patient' ? '#fff' : 'var(--text-primary)',
                    borderRadius: msg.from === 'patient' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    padding: '10px 14px', fontSize: 13, lineHeight: 1.5,
                    border: msg.from === 'patient' ? 'none' : '1px solid var(--border)',
                  }}>
                    {msg.text}
                    <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4, textAlign: 'right' }}>{msg.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 8, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                placeholder="Type a message..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
              />
              <button className="btn btn-primary" style={{ padding: '10px 14px' }} onClick={sendMessage}>
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
