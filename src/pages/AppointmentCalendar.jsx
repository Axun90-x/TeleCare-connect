import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Video, Plus, Calendar } from 'lucide-react';
import { calendarEvents, appointments } from '../data/dummyData';

const colorMap = {
  blue: { bg: '#eff6ff', border: '#3b82f6', text: '#1d4ed8' },
  green: { bg: '#f0fdf4', border: '#22c55e', text: '#15803d' },
  orange: { bg: '#fff7ed', border: '#f97316', text: '#c2410c' },
  purple: { bg: '#faf5ff', border: '#a855f7', text: '#7e22ce' },
  teal: { bg: '#f0fdfa', border: '#14b8a6', text: '#0f766e' },
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function AppointmentCalendar() {
  const today = new Date(2026, 10, 25); // Nov 25, 2026
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDay, setSelectedDay] = useState(25);
  const [view, setView] = useState('month'); // 'month' | 'list'

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;

  const getEventsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter(e => e.date === dateStr);
  };

  const prevMonth = () => {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  };

  const selectedDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
  const selectedEvents = calendarEvents.filter(e => e.date === selectedDateStr);

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Appointment Calendar</div>
          <div className="page-subtitle">Manage and track all your appointments</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="tabs">
            <button className={`tab-btn ${view === 'month' ? 'active' : ''}`} onClick={() => setView('month')}>Month</button>
            <button className={`tab-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</button>
          </div>
          <Link to="/book-appointment" className="btn btn-primary"><Plus size={16} /> New Appointment</Link>
        </div>
      </div>

      {view === 'month' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          {/* Calendar Grid */}
          <div className="card">
            {/* Month navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <button className="icon-btn" onClick={prevMonth}><ChevronLeft size={18} /></button>
              <h2 style={{ fontSize: 20, fontWeight: 800 }}>{monthNames[month]} {year}</h2>
              <button className="icon-btn" onClick={nextMonth}><ChevronRight size={18} /></button>
            </div>

            {/* Day names */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, marginBottom: 8 }}>
              {dayNames.map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', padding: '4px 0' }}>{d}</div>
              ))}
            </div>

            {/* Day cells */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {/* Empty cells */}
              {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dayEvents = getEventsForDay(day);
                const isToday = day === 25 && month === 10 && year === 2026;
                const isSelected = day === selectedDay;
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    style={{
                      minHeight: 72, padding: '6px 8px', borderRadius: 10, cursor: 'pointer',
                      border: `1.5px solid ${isSelected ? 'var(--primary)' : 'transparent'}`,
                      background: isSelected ? 'var(--primary-bg)' : isToday ? '#f0fdf4' : 'var(--bg)',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--border-light)'; }}
                    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = isToday ? '#f0fdf4' : 'var(--bg)'; }}
                  >
                    <div style={{
                      fontWeight: isToday || isSelected ? 800 : 500,
                      fontSize: 14,
                      color: isSelected ? 'var(--primary)' : isToday ? 'var(--success)' : 'var(--text-primary)',
                      marginBottom: 4,
                    }}>{day}</div>
                    {dayEvents.slice(0, 2).map(ev => {
                      const c = colorMap[ev.color] || colorMap.blue;
                      return (
                        <div key={ev.date + ev.title} style={{
                          fontSize: 10, fontWeight: 600, padding: '2px 5px', borderRadius: 4,
                          background: c.bg, color: c.text, borderLeft: `3px solid ${c.border}`,
                          marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                        }}>
                          {ev.time}
                        </div>
                      );
                    })}
                    {dayEvents.length > 2 && <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>+{dayEvents.length - 2} more</div>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Day Detail */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 800, fontSize: 17 }}>
                  {monthNames[month]} {selectedDay}, {year}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  {selectedEvents.length} appointment{selectedEvents.length !== 1 ? 's' : ''}
                </div>
              </div>
              {selectedEvents.length === 0 ? (
                <div className="empty-state" style={{ padding: '32px 0' }}>
                  <Calendar size={36} style={{ opacity: 0.3, margin: '0 auto 10px' }} />
                  <div style={{ fontWeight: 600 }}>No appointments</div>
                  <div style={{ fontSize: 13 }}>This day is free</div>
                  <Link to="/book-appointment" className="btn btn-primary btn-sm" style={{ marginTop: 14 }}>Book Now</Link>
                </div>
              ) : (
                selectedEvents.map(ev => {
                  const c = colorMap[ev.color] || colorMap.blue;
                  return (
                    <div key={ev.title} style={{
                      padding: 14, borderRadius: 10, background: c.bg,
                      borderLeft: `4px solid ${c.border}`, marginBottom: 10,
                    }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: c.text }}>{ev.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Video size={13} /> {ev.time} · Video Call
                      </div>
                      <Link to="/consultation" className="btn btn-sm" style={{ marginTop: 10, background: c.border, color: '#fff', fontSize: 12 }}>
                        Join Call
                      </Link>
                    </div>
                  );
                })
              )}
            </div>

            {/* Upcoming events */}
            <div className="card">
              <div className="section-title" style={{ marginBottom: 14 }}>All Upcoming</div>
              {calendarEvents.map(ev => {
                const c = colorMap[ev.color] || colorMap.blue;
                return (
                  <div key={ev.title} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.border, flexShrink: 0, marginTop: 4 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{ev.date} · {ev.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {['Upcoming', 'Past'].map(section => {
            const isUpcoming = section === 'Upcoming';
            const list = appointments.filter(a => isUpcoming ? a.status === 'upcoming' : a.status === 'completed');
            return (
              <div key={section}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12, padding: '0 4px' }}>{section}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {list.map(apt => (
                    <div key={apt.id} className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <div style={{
                        width: 56, flexShrink: 0, textAlign: 'center',
                        background: 'var(--primary-bg)', borderRadius: 12, padding: '10px 8px',
                      }}>
                        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>
                          {apt.date.split('-')[2]}
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>
                          {monthNames[parseInt(apt.date.split('-')[1]) - 1].slice(0,3).toUpperCase()}
                        </div>
                      </div>
                      <div className={`avatar avatar-md bg-${apt.color}`}>{apt.doctorAvatar}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700 }}>{apt.doctorName}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{apt.specialty} · {apt.time} · {apt.type}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{apt.notes}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexDirection: 'column', alignItems: 'flex-end' }}>
                        <span className={`status-pill status-${apt.status}`}>{apt.status}</span>
                        {isUpcoming && <Link to="/consultation" className="btn btn-primary btn-sm"><Video size={13} /> Join</Link>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
