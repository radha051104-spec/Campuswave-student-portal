import { useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon';
import { getAll, create, update, remove } from '../services/courseService';
import { errorMessage } from '../utils/errorMessage';
import { isTeacher } from '../utils/roles';
import { useBookmarks } from '../hooks';

const emptyForm = { title: '', description: '', credits: 3 };

// colour accent of a course row depends on its credits
function tone(credits) {
  if (credits <= 2) return 'a';
  if (credits === 3) return 'b';
  if (credits <= 5) return 'c';
  return 'd';
}

export default function CoursesPage({ session }) {
  const teacher = isTeacher(session);
  const { isBookmarked, toggle, ids } = useBookmarks(session.email);

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = useCallback(async () => {
    setError('');
    try {
      const response = await getAll();
      setCourses(response.data);
    } catch (err) {
      setError(errorMessage(err, 'Could not load courses.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return courses;
    return courses.filter((c) => `${c.title} ${c.description || ''}`.toLowerCase().includes(term));
  }, [courses, search]);

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const firstName = (session.name || '').split(' ')[0];

  function startEdit(course) {
    setEditingId(course.courseId);
    setForm({ title: course.title, description: course.description || '', credits: course.credits });
    setMessage('');
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSave(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    const body = { title: form.title, description: form.description, credits: Number(form.credits) };
    try {
      if (editingId === null) {
        await create(body);
        setMessage('Course added.');
      } else {
        await update(editingId, body);
        setMessage('Course updated.');
      }
      cancelEdit();
      await load();
    } catch (err) {
      setError(errorMessage(err, 'Could not save the course.'));
    }
  }

  async function handleDelete(course) {
    setError('');
    setMessage('');
    try {
      await remove(course.courseId);
      setMessage('Course deleted.');
      await load();
    } catch (err) {
      setError(errorMessage(err, 'Could not delete the course.'));
    }
  }

  return (
    <section>
      <div className="banner">
        <div className="banner-text">
          <p className="eyebrow">{teacher ? 'Teacher workspace' : 'Student space'}</p>
          <h2>Hello, {firstName}</h2>
          <p className="banner-sub">
            {teacher ? 'Create and manage the courses students see.' : 'Browse courses and bookmark the ones you like.'}
          </p>
        </div>
        <div className="banner-stats">
          <div className="stat-pill"><strong>{courses.length}</strong><span>Courses</span></div>
          <div className="stat-pill"><strong>{totalCredits}</strong><span>Credits</span></div>
          <div className="stat-pill"><strong>{ids.length}</strong><span>Saved</span></div>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert" id="courses-error">{error}</div>}
      {message && <div className="alert alert-success" role="status" id="courses-message">{message}</div>}

      {teacher ? (
        <form className="card course-form" onSubmit={handleSave} id="course-form">
          <h3>{editingId === null ? 'Add a course' : 'Edit course'}</h3>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="course-title">Title</label>
              <input id="course-title" type="text" maxLength={150} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div className="field">
              <label htmlFor="course-description">Description</label>
              <input id="course-description" type="text" maxLength={500} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="field field-small">
              <label htmlFor="course-credits">Credits</label>
              <input id="course-credits" type="number" min="1" max="10" value={form.credits} onChange={(e) => setForm({ ...form, credits: e.target.value })} required />
            </div>
            <div className="form-actions">
              <button type="submit" id="course-save" className="btn btn-primary">
                {editingId === null ? 'Add' : 'Update'}
              </button>
              {editingId !== null && (
                <button type="button" className="btn btn-ghost" onClick={cancelEdit}>Cancel</button>
              )}
            </div>
          </div>
        </form>
      ) : (
        <div className="notice" id="readonly-notice">
          <Icon name="lock" size={16} /> You have read-only access. Only teachers can add, edit or delete courses.
        </div>
      )}

      <div className="list-tools">
        <h3>All courses</h3>
        <div className="search-pill">
          <Icon name="search" className="input-icon" />
          <input
            id="course-search"
            type="search"
            aria-label="Search courses"
            placeholder="Search courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading courses...</p>
      ) : visible.length === 0 ? (
        <div className="empty">No courses found.</div>
      ) : (
        <ul className="course-list">
          {visible.map((course) => (
            <li className={`course-row tone-${tone(course.credits)}`} data-testid="course-row" key={course.courseId}>
              <div className="credit-orb">
                <strong>{course.credits}</strong>
                <span>credits</span>
              </div>

              <div className="course-body">
                <h3>{course.title}</h3>
                <p>{course.description || 'No description yet.'}</p>
                <span className="by">Added by {course.createdByName || 'the school'}</span>
              </div>

              <div className="course-side">
                <button
                  type="button"
                  className={`bookmark-btn${isBookmarked(course.courseId) ? ' active' : ''}`}
                  aria-label={`Bookmark ${course.title}`}
                  aria-pressed={isBookmarked(course.courseId)}
                  onClick={() => toggle(course.courseId)}
                >
                  <Icon name="bookmark" filled={isBookmarked(course.courseId)} />
                </button>

                {teacher && (
                  <div className="row-actions">
                    <button type="button" className="btn btn-soft edit-btn" onClick={() => startEdit(course)}>
                      <Icon name="edit" size={15} /> Edit
                    </button>
                    <button type="button" className="btn btn-coral delete-btn" onClick={() => handleDelete(course)}>
                      <Icon name="trash" size={15} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
