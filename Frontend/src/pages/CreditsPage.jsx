import { useEffect, useState } from 'react';
import { getAll } from '../services/courseService';
import { errorMessage } from '../utils/errorMessage';
import { useBookmarks, useCreditGoal } from '../hooks';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CreditsPage({ session }) {
  const { ids } = useBookmarks(session.email);
  const { goal, setGoal } = useCreditGoal(session.email);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getAll()
      .then((response) => setCourses(response.data))
      .catch((err) => setError(errorMessage(err, 'Could not load courses.')));
  }, []);

  const saved = courses.filter((c) => ids.includes(c.courseId));
  const savedCredits = saved.reduce((sum, c) => sum + c.credits, 0);
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const percent = Math.min(100, Math.round((savedCredits / goal) * 100));

  return (
    <section>
      <div className="page-title">
        <div>
          <h2>Credit tracker</h2>
          <p className="muted">Your bookmarked courses measured against your credit goal.</p>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <div className="credit-layout">
        <div className="card ring-card">
          <div className="ring" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Credit goal progress">
            <svg viewBox="0 0 140 140">
              <circle className="ring-bg" cx="70" cy="70" r={RADIUS} />
              <circle
                className="ring-fg"
                cx="70"
                cy="70"
                r={RADIUS}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - percent / 100)}
                transform="rotate(-90 70 70)"
              />
              <text x="70" y="78" textAnchor="middle" className="ring-text">{percent}%</text>
            </svg>
          </div>
          <p className="muted small">{savedCredits} of {goal} credits</p>
          <div className="field field-inline">
            <label htmlFor="credit-goal">Goal</label>
            <input id="credit-goal" type="number" min="1" max="200" value={goal} onChange={(e) => setGoal(e.target.value)} />
          </div>
        </div>

        <div className="credit-side">
          <div className="mini-stats">
            <div className="stat-card"><span className="stat-number">{savedCredits}</span><span className="stat-label">Credits saved</span></div>
            <div className="stat-card"><span className="stat-number">{totalCredits}</span><span className="stat-label">Credits on offer</span></div>
            <div className="stat-card"><span className="stat-number">{saved.length}</span><span className="stat-label">Courses saved</span></div>
          </div>

          {saved.length > 0 && (
            <ul className="list-card">
              {saved.map((course) => (
                <li key={course.courseId} className="list-row">
                  <strong>{course.title}</strong>
                  <span className="chip">{course.credits} credits</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
