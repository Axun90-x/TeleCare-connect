import React, { useState } from 'react';
import {
  FileText, Activity, ScanLine, Pill, Download,
  Search, Eye, Plus, ChevronRight, Calendar,
  Stethoscope,
} from 'lucide-react';
import { currentPatient, medicalRecords, vitals, prescriptions } from '../data/dummyData';

const typeIcons = {
  'Lab Report': Activity,
  'Prescription': Pill,
  'Imaging': ScanLine,
  'Report': FileText,
  'Consultation': Stethoscope,
};

const typeColors = {
  'Lab Report': 'blue',
  'Prescription': 'green',
  'Imaging': 'purple',
  'Report': 'orange',
  'Consultation': 'teal',
};

export default function MedicalRecords() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [activeTab, setActiveTab] = useState('records');

  const types = ['All', ...new Set(medicalRecords.map(r => r.type))];
  const filtered = medicalRecords.filter(r =>
    (filterType === 'All' || r.type === filterType) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Medical Records</div>
          <div className="page-subtitle">Your complete health history in one place</div>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Upload Record</button>
      </div>

      {/* Patient card */}
      <div className="card" style={{
        marginBottom: 24, background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
        color: '#fff', border: 'none',
      }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="avatar avatar-xl bg-purple" style={{ flexShrink: 0 }}>
            {currentPatient.avatar}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>{currentPatient.name}</div>
            <div style={{ fontSize: 14, color: '#94a3b8', marginTop: 4 }}>
              {currentPatient.age} yrs · {currentPatient.gender} · Blood Type: {currentPatient.bloodType}
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
              {[
                { label: 'Conditions', vals: currentPatient.conditions },
                { label: 'Allergies', vals: currentPatient.allergies },
              ].map(({ label, vals }) => (
                <div key={label}>
                  <div style={{ fontSize: 10, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {vals.map(v => (
                      <span key={v} style={{
                        background: 'rgba(255,255,255,0.1)', borderRadius: 20,
                        padding: '3px 10px', fontSize: 12, fontWeight: 600,
                      }}>{v}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {vitals.slice(0, 4).map(v => (
              <div key={v.label} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{v.value}</div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>{v.unit}</div>
                <div style={{ fontSize: 10, color: '#64748b' }}>{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
        {[
          { id: 'records', label: 'All Records' },
          { id: 'vitals', label: 'Vitals History' },
          { id: 'medications', label: 'Medications' },
        ].map(t => (
          <button
            key={t.id}
            className={`btn btn-sm ${activeTab === t.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab(t.id)}
          >{t.label}</button>
        ))}
      </div>

      {activeTab === 'records' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedRecord ? '1fr 360px' : '1fr', gap: 24 }}>
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
              <div className="header-search" style={{ flex: 1, minWidth: 200 }}>
                <Search size={15} />
                <input placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              {types.map(t => (
                <button key={t} className={`btn btn-sm ${filterType === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilterType(t)}>{t}</button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filtered.map(rec => {
                const Icon = typeIcons[rec.type] || FileText;
                const color = typeColors[rec.type] || 'blue';
                return (
                  <div
                    key={rec.id}
                    className="card card-hover"
                    onClick={() => setSelectedRecord(rec)}
                    style={{
                      cursor: 'pointer',
                      border: `1.5px solid ${selectedRecord?.id === rec.id ? 'var(--primary)' : 'var(--border)'}`,
                      background: selectedRecord?.id === rec.id ? 'var(--primary-bg)' : 'var(--bg-card)',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <div className={`bg-${color}`} style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={20} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 15 }}>{rec.title}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
                              {rec.doctor} · {rec.date}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
                            <span className={`status-pill status-${rec.status.toLowerCase()}`}>{rec.status}</span>
                            <span className={`tag tag-${color}`}>{rec.type}</span>
                          </div>
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.5 }}>{rec.summary}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Record Detail */}
          {selectedRecord && (
            <div style={{ position: 'sticky', top: 'calc(var(--header-height) + 20px)' }}>
              <div className="card">
                {(() => {
                  const Icon = typeIcons[selectedRecord.type] || FileText;
                  const color = typeColors[selectedRecord.type] || 'blue';
                  return (
                    <>
                      <div style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
                        <div className={`bg-${color}`} style={{ width: 52, height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 17 }}>{selectedRecord.title}</div>
                          <span className={`tag tag-${color} mt-4`}>{selectedRecord.type}</span>
                        </div>
                      </div>
                      <div className="divider" />
                      {[
                        { label: 'Date', val: selectedRecord.date },
                        { label: 'Physician', val: selectedRecord.doctor },
                        { label: 'Status', val: selectedRecord.status },
                        { label: 'ID', val: selectedRecord.id },
                      ].map(({ label, val }) => (
                        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{val}</span>
                        </div>
                      ))}
                      <div style={{ marginTop: 16, padding: '12px 14px', background: 'var(--bg)', borderRadius: 10 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Summary</div>
                        <div style={{ fontSize: 14, lineHeight: 1.6 }}>{selectedRecord.summary}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                        <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}><Eye size={15} /> View Full</button>
                        <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}><Download size={15} /> Download</button>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'vitals' && (
        <div>
          <div className="grid-2" style={{ marginBottom: 24 }}>
            {vitals.map(v => (
              <div key={v.label} className="card">
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{v.label}</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80 }}>
                  {[70,85,78,92,65,88,80,95,72,88,76,v.value].map((val, i) => (
                    <div key={i} style={{
                      flex: 1, background: i === 11 ? 'var(--primary)' : 'var(--primary-bg)',
                      borderRadius: '3px 3px 0 0',
                      height: `${(parseInt(val) / 150) * 100}%`,
                      minHeight: 4, transition: 'height 0.3s',
                    }} />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Last 12 readings</span>
                  <span style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>{v.value} <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-muted)' }}>{v.unit}</span></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'medications' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {currentPatient.medications.map(med => (
            <div key={med.name} className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div className="bg-green" style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Pill size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{med.name} <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-muted)' }}>{med.dose}</span></div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{med.frequency}</div>
              </div>
              <span className="tag tag-green">Active</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
