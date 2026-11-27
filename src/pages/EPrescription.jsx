import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, Printer, Share2, Trash2, CheckCircle, AlertCircle, Info, Search } from 'lucide-react';
import { currentDoctor, currentPatient, prescriptions } from '../data/dummyData';

const medicineDB = [
  { name: 'Metformin', category: 'Antidiabetic', strengths: ['250mg', '500mg', '750mg', '1000mg'] },
  { name: 'Lisinopril', category: 'ACE Inhibitor', strengths: ['2.5mg', '5mg', '10mg', '20mg'] },
  { name: 'Atorvastatin', category: 'Statin', strengths: ['10mg', '20mg', '40mg', '80mg'] },
  { name: 'Amlodipine', category: 'Calcium Channel Blocker', strengths: ['2.5mg', '5mg', '10mg'] },
  { name: 'Omeprazole', category: 'PPI', strengths: ['10mg', '20mg', '40mg'] },
  { name: 'Amoxicillin', category: 'Antibiotic', strengths: ['250mg', '500mg', '875mg'] },
  { name: 'Ibuprofen', category: 'NSAID', strengths: ['200mg', '400mg', '600mg', '800mg'] },
  { name: 'Cetirizine', category: 'Antihistamine', strengths: ['5mg', '10mg'] },
];

const frequencies = ['Once daily', 'Twice daily', 'Three times daily', 'Four times daily', 'Every 8 hours', 'Every 12 hours', 'As needed'];
const durations = ['7 days', '14 days', '30 days', '60 days', '90 days', '6 months', '1 year', 'Ongoing'];

export default function EPrescription() {
  const [view, setView] = useState('builder'); // 'builder' | 'history'
  const [drugs, setDrugs] = useState([{ id: 1, ...prescriptions[0] }]);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [notes, setNotes] = useState('Follow up in 4 weeks. Monitor blood glucose and BP daily.');
  const [diagnosis, setDiagnosis] = useState('Type 2 Diabetes Mellitus with Hypertension');

  const addDrug = (med) => {
    setDrugs(d => [...d, {
      id: Date.now(),
      medication: med.name,
      genericName: med.name,
      strength: med.strengths[0],
      form: 'Tablet',
      frequency: 'Once daily',
      duration: '30 days',
      quantity: 30,
      refills: 1,
      instructions: '',
      warnings: [],
      category: med.category,
    }]);
    setShowSearch(false);
    setSearch('');
  };

  const removeDrug = (id) => setDrugs(d => d.filter(x => x.id !== id));
  const updateDrug = (id, field, val) => setDrugs(d => d.map(x => x.id === id ? { ...x, [field]: val } : x));

  const filtered = medicineDB.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">E-Prescription Builder</div>
          <div className="page-subtitle">Create and manage digital prescriptions</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="tabs">
            <button className={`tab-btn ${view === 'builder' ? 'active' : ''}`} onClick={() => setView('builder')}>Builder</button>
            <button className={`tab-btn ${view === 'history' ? 'active' : ''}`} onClick={() => setView('history')}>History</button>
          </div>
        </div>
      </div>

      {view === 'history' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {prescriptions.map(rx => (
            <div key={rx.id} className="card card-hover">
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div className="bg-blue" style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16 }}>{rx.medication} {rx.strength}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{rx.genericName} · {rx.category}</div>
                    </div>
                    <span className="tag tag-green">Active</span>
                  </div>
                  <div style={{ display: 'flex', gap: 20, marginTop: 10, flexWrap: 'wrap' }}>
                    {[
                      { label: 'Form', val: rx.form },
                      { label: 'Frequency', val: rx.frequency },
                      { label: 'Duration', val: rx.duration },
                      { label: 'Qty', val: rx.quantity },
                      { label: 'Refills', val: rx.refills },
                    ].map(({ label, val }) => (
                      <div key={label}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 1 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--bg)', borderRadius: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <Info size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle', color: 'var(--primary)' }} />
                    {rx.instructions}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          {/* Builder */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Patient & Doctor Info */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Prescription Details</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>RX-{Date.now().toString().slice(-6)}</div>
              </div>
              <div className="grid-2">
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Prescriber</div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div className="avatar avatar-sm bg-blue">{currentDoctor.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{currentDoctor.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{currentDoctor.specialty} · {currentDoctor.license}</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Patient</div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div className="avatar avatar-sm bg-purple">{currentPatient.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{currentPatient.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>ID: {currentPatient.id} · {currentPatient.age}y {currentPatient.gender}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <div className="form-group">
                  <label className="form-label">Diagnosis / Clinical Indication</label>
                  <input className="form-input" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} />
                </div>
              </div>
            </div>

            {/* Drug Entries */}
            {drugs.map((drug, idx) => (
              <div key={drug.id} className="card" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div className="bg-blue" style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>Rx</span>
                    </div>
                    <span style={{ fontWeight: 700 }}>Medication {idx + 1}</span>
                    <span className="tag tag-blue">{drug.category}</span>
                  </div>
                  <button onClick={() => removeDrug(drug.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 4 }}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Medication Name</label>
                    <input className="form-input" value={drug.medication} onChange={e => updateDrug(drug.id, 'medication', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Strength</label>
                    <input className="form-input" value={drug.strength} onChange={e => updateDrug(drug.id, 'strength', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Dosage Form</label>
                    <select className="form-select" value={drug.form} onChange={e => updateDrug(drug.id, 'form', e.target.value)}>
                      {['Tablet', 'Capsule', 'Liquid', 'Injection', 'Topical', 'Inhaler', 'Patch'].map(f => <option key={f}>{f}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Frequency</label>
                    <select className="form-select" value={drug.frequency} onChange={e => updateDrug(drug.id, 'frequency', e.target.value)}>
                      {frequencies.map(f => <option key={f}>{f}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <select className="form-select" value={drug.duration} onChange={e => updateDrug(drug.id, 'duration', e.target.value)}>
                      {durations.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quantity / Refills</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input className="form-input" type="number" value={drug.quantity} onChange={e => updateDrug(drug.id, 'quantity', e.target.value)} style={{ flex: 1 }} placeholder="Qty" />
                      <input className="form-input" type="number" value={drug.refills} onChange={e => updateDrug(drug.id, 'refills', e.target.value)} style={{ flex: 1 }} placeholder="Refills" />
                    </div>
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: 14 }}>
                  <label className="form-label">Special Instructions</label>
                  <input className="form-input" value={drug.instructions} onChange={e => updateDrug(drug.id, 'instructions', e.target.value)} placeholder="e.g., Take with food, avoid alcohol..." />
                </div>
              </div>
            ))}

            {/* Add Medication */}
            <div style={{ position: 'relative' }}>
              <button
                className="btn btn-secondary w-full"
                style={{ justifyContent: 'center', borderStyle: 'dashed', borderWidth: 2 }}
                onClick={() => setShowSearch(v => !v)}
              >
                <Plus size={18} /> Add Medication
              </button>
              {showSearch && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 50, marginTop: 4,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 12, boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
                }}>
                  <div className="header-search" style={{ borderRadius: 0, border: 'none', borderBottom: '1px solid var(--border)' }}>
                    <Search size={15} />
                    <input autoFocus placeholder="Search medications..." value={search} onChange={e => setSearch(e.target.value)} />
                  </div>
                  <div style={{ maxHeight: 240, overflow: 'auto' }}>
                    {filtered.map(med => (
                      <div
                        key={med.name}
                        className="dropdown-item"
                        onClick={() => addDrug(med)}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{med.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{med.category} · {med.strengths.join(', ')}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="card">
              <div className="form-group">
                <label className="form-label">Clinical Notes & Follow-up Instructions</label>
                <textarea className="form-textarea" rows={3} value={notes} onChange={e => setNotes(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Preview / Actions */}
          <div style={{ position: 'sticky', top: 'calc(var(--header-height) + 20px)', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Prescription Summary</div>
              <div style={{ background: 'var(--bg)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Date</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Nov 25, 2026</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Medications</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{drugs.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Patient</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{currentPatient.name}</span>
                </div>
              </div>
              {drugs.map((d, i) => (
                <div key={d.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)', fontSize: 13 }}>
                  <div style={{ fontWeight: 700 }}>{d.medication} {d.strength}</div>
                  <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>{d.frequency} · {d.duration}</div>
                </div>
              ))}
              {!generated ? (
                <button className="btn btn-primary w-full" style={{ marginTop: 16, justifyContent: 'center' }} onClick={() => setGenerated(true)}>
                  <FileText size={16} /> Generate Prescription
                </button>
              ) : (
                <div style={{ marginTop: 16 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '12px 14px', background: 'var(--success-bg)', borderRadius: 10, marginBottom: 12 }}>
                    <CheckCircle size={18} color="var(--success)" />
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--success)' }}>Prescription generated!</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}><Printer size={15} /> Print</button>
                    <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}><Share2 size={15} /> Send</button>
                  </div>
                </div>
              )}
            </div>

            <div className="card" style={{ background: 'var(--warning-bg)', border: '1px solid var(--warning)', padding: '14px 16px' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <AlertCircle size={18} color="var(--warning)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#92400e', marginBottom: 4 }}>Allergy Alert</div>
                  <div style={{ fontSize: 12, color: '#78350f' }}>
                    Patient is allergic to: <strong>{currentPatient.allergies.join(', ')}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
