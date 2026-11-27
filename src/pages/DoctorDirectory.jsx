import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Star, MapPin, Clock, Award, ChevronDown, Video, Calendar } from 'lucide-react';
import { doctors } from '../data/dummyData';

const specialties = ['All', 'Cardiology', 'Neurology', 'Dermatology', 'Orthopedics', 'Psychiatry', 'Pediatrics'];
const sortOptions = ['Highest Rated', 'Most Reviewed', 'Lowest Fee', 'Next Available'];

export default function DoctorDirectory() {
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [sort, setSort] = useState('Highest Rated');
  const [selected, setSelected] = useState(null);

  let filtered = doctors.filter(d =>
    (specialty === 'All' || d.specialty === specialty) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  if (sort === 'Highest Rated') filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  if (sort === 'Most Reviewed') filtered = [...filtered].sort((a,b) => b.reviews - a.reviews);
  if (sort === 'Lowest Fee') filtered = [...filtered].sort((a,b) => a.fee - b.fee);

  const doc = selected || filtered[0];

  return (
    <div className="fade-up">
      <div className="page-header">
        <div className="page-title">Find a Doctor</div>
        <div className="page-subtitle">Browse our network of verified specialists</div>
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ marginBottom: 24, padding: '16px 20px' }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div className="header-search" style={{ flex: 1, minWidth: 200 }}>
            <Search size={16} />
            <input
              placeholder="Search by name or specialty..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {specialties.map(s => (
              <button key={s}
                className={`btn btn-sm ${specialty === s ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSpecialty(s)}
              >{s}</button>
            ))}
          </div>
          <select
            className="form-select"
            style={{ width: 'auto', padding: '8px 14px' }}
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            {sortOptions.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'start' }}>
        {/* Doctor List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{filtered.length} doctors found</div>
          {filtered.map(doc => (
            <div
              key={doc.id}
              className="card card-hover"
              onClick={() => setSelected(doc)}
              style={{
                cursor: 'pointer',
                border: `1.5px solid ${selected?.id === doc.id ? 'var(--primary)' : 'var(--border)'}`,
                background: selected?.id === doc.id ? 'var(--primary-bg)' : 'var(--bg-card)',
              }}
            >
              <div style={{ display: 'flex', gap: 16 }}>
                <div className={`avatar avatar-xl bg-${doc.color}`} style={{ flexShrink: 0 }}>{doc.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16 }}>{doc.name}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{doc.specialty} · {doc.education}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 800, fontSize: 20, color: 'var(--primary)' }}>\$${doc.fee}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>per session</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13 }}>
                      <Star size={14} fill="#f59e0b" color="#f59e0b" />
                      <strong>{doc.rating}</strong>
                      <span style={{ color: 'var(--text-muted)' }}>({doc.reviews})</span>
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
                      <MapPin size={13} /> {doc.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-secondary)' }}>
                      <Award size={13} /> {doc.experience} exp.
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--success)' }}>
                      <Clock size={13} /> {doc.nextAvailable}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                    {doc.tags.map(t => <span key={t} className="tag tag-blue">{t}</span>)}
                    {doc.languages.map(l => <span key={l} className="tag tag-teal">{l}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {doc && (
          <div style={{ position: 'sticky', top: 'calc(var(--header-height) + 20px)' }}>
            <div className="card">
              <div style={{ textAlign: 'center', paddingBottom: 20, borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
                <div className={`avatar avatar-xl bg-${doc.color}`} style={{ margin: '0 auto 12px' }}>{doc.avatar}</div>
                <div style={{ fontWeight: 800, fontSize: 18 }}>{doc.name}</div>
                <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>{doc.specialty}</div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 8 }}>
                  <Star size={16} fill="#f59e0b" color="#f59e0b" />
                  <span style={{ fontWeight: 700 }}>{doc.rating}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>({doc.reviews} reviews)</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                {[
                  { label: 'Experience', val: doc.experience },
                  { label: 'Location', val: doc.location },
                  { label: 'Education', val: doc.education },
                  { label: 'Fee', val: `\$${doc.fee}/session` },
                ].map(({ label, val }) => (
                  <div key={label} style={{ background: 'var(--bg)', padding: '10px 12px', borderRadius: 10 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{val}</div>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{doc.about}</p>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Specializations</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {doc.tags.map(t => <span key={t} className="tag tag-blue">{t}</span>)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexDirection: 'column' }}>
                <Link to="/book-appointment" className="btn btn-primary w-full" style={{ justifyContent: 'center' }}>
                  <Calendar size={16} /> Book Appointment
                </Link>
                <Link to="/consultation" className="btn btn-secondary w-full" style={{ justifyContent: 'center' }}>
                  <Video size={16} /> Start Video Consult
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
