import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import { getAll } from '../services/courseService';
import { errorMessage } from '../utils/errorMessage';
import { useBookmarks } from '../hooks';

export default function BookmarksPage({ session }) {
  const { ids, toggle } = useBookmarks(session.email);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAll()
      .then((response) => setCourses(response.data))
      .catch((err) => setError(errorMessage(err, 'Could not load courses.')))
      .finally(() => setLoading(false));
  }, []);

  const saved = courses.filter((c) => ids.includes(c.courseId));
  const credits = saved.reduce((sum, c) => sum + c.credits, 0);

  return (
    <section>
      <div className="page-title">
        <div>
          <h2>Saved shelf</h2>
          <p className="muted">Courses you bookmarked for later.</p>
        </div>
        <span className="chip chip-big">{credits} credits saved</span>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : saved.length === 0 ? (
        <div className="empty">
          <Icon name="bookmark" size={30} />
          <p>Your shelf is empty. Tap the bookmark on a course to save it here.</p>
        </div>
      ) : (
        <div className="tile-grid">
          {saved.map((course) => (
            <article key={course.courseId} className="tile">
              <span className="chip">{course.credits} credits</span>
              <h3>{course.title}</h3>
              <p className="muted small">{course.description || 'No description yet.'}</p>
              <button type="button" className="btn btn-soft" aria-label={`Remove bookmark ${course.title}`} onClick={() => toggle(course.courseId)}>
                <Icon name="x" size={15} /> Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
