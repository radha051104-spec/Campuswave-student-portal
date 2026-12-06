import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon';
import { getAll } from '../services/courseService';
import { useEvents } from '../hooks';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const pad = (n) => String(n).padStart(2, '0');
const ymd = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

// A scrolling day strip plus an agenda, instead of a month grid
export default function CalendarPage({ session }) {
  const today = new Date();
  const todayKey = ymd(today.getFullYear(), today.getMonth(), today.getDate());

  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selected, setSelected] = useState(todayKey);
  const [title, setTitle] = useState('');
  const [courses, setCourses] = useState([]);
  const { events, add, remove } = useEvents(session.email);

  useEffect(() => {
    getAll()
      .then((response) => setCourses(response.data))
      .catch(() => setCourses([]));
  }, []);

  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const eventsOn = (key) => events.filter((e) => e.date === key);
  const coursesOn = (key) => courses.filter((c) => (c.createdAt || '').slice(0, 10) === key);

  const upcoming = useMemo(
    () => events.filter((e) => e.date >= todayKey).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6),
    [events, todayKey]
  );

  function shiftMonth(delta) {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
    setSelected(ymd(next.getFullYear(), next.getMonth(), 1));
  }

  function handleAdd(event) {
    event.preventDefault();
    if (!title.trim()) return;
    add(title.trim(), selected);
    setTitle('');
  }

  const [sy, sm, sd] = selected.split('-').map(Number);
  const selectedLabel = new Date(sy, sm - 1, sd).toDateString();
  const selectedEvents = eventsOn(selected);
  const selectedCourses = coursesOn(selected);

  return (
    <section>
      <div className="page-title">
        <div>
          <h2>Calendar</h2>
          <p className="muted">Plan your days. Dates when courses were added are marked too.</p>
        </div>
        <div className="month-switch">
          <button type="button" className="icon-btn" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
            <Icon name="chevron-left" />
          </button>
          <strong id="calendar-title">{MONTHS[cursor.month]} {cursor.year}</strong>
          <button type="button" className="icon-btn" aria-label="Next month" onClick={() => shiftMonth(1)}>
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>

      <div className="day-strip">
        {days.map((day) => {
          const key = ymd(cursor.year, cursor.month, day);
          const weekday = WEEKDAYS[new Date(cursor.year, cursor.month, day).getDay()];
          return (
            <button
              type="button"
              key={key}
              className={`day-pill${key === todayKey ? ' today' : ''}${key === selected ? ' selected' : ''}`}
              aria-label={`Select ${key}`}
              aria-pressed={key === selected}
              onClick={() => setSelected(key)}
            >
              <span className="dow">{weekday}</span>
              <span className="dnum">{day}</span>
              <span className="dots">
                {eventsOn(key).length > 0 && <i className="dot dot-event" />}
                {coursesOn(key).length > 0 && <i className="dot dot-course" />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="agenda-layout">
        <div className="card agenda">
          <h3>{selectedLabel}</h3>

          <form onSubmit={handleAdd} className="inline-form">
            <input id="event-title" type="text" aria-label="Event title" placeholder="Add a note or event" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
            <button type="submit" id="event-add" className="btn btn-primary">
              <Icon name="plus" size={16} /> Add
            </button>
          </form>

          {selectedEvents.length === 0 && selectedCourses.length === 0 && <p className="muted small">Nothing planned for this day.</p>}

          <ul className="plain-list">
            {selectedCourses.map((c) => (
              <li key={`course-${c.courseId}`} className="event-row event-course">
                <Icon name="book" size={15} /> Course added: {c.title}
              </li>
            ))}
            {selectedEvents.map((e) => (
              <li key={e.id} className="event-row">
                <span>{e.title}</span>
                <button type="button" className="icon-btn" aria-label={`Delete event ${e.title}`} onClick={() => remove(e.id)}>
                  <Icon name="trash" size={15} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card upcoming">
          <h3>Coming up</h3>
          {upcoming.length === 0 ? (
            <p className="muted small">No upcoming events yet.</p>
          ) : (
            <ul className="plain-list">
              {upcoming.map((e) => (
                <li key={e.id} className="upcoming-row">
                  <span className="when">{e.date}</span>
                  <span>{e.title}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="legend">
            <span><i className="dot dot-event" /> Your event</span>
            <span><i className="dot dot-course" /> Course added</span>
          </div>
        </div>
      </div>
    </section>
  );
}
