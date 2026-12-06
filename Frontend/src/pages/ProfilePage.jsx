import Icon from '../components/Icon';
import { useBookmarks, useEvents } from '../hooks';

function initials(name) {
  return (name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function ProfilePage({ session, onLogout }) {
  const { ids } = useBookmarks(session.email);
  const { events } = useEvents(session.email);
  const expires = session.expiresAt ? new Date(session.expiresAt).toLocaleString() : '-';

  return (
    <section className="profile">
      <div className="cover" aria-hidden="true" />

      <div className="profile-head">
        <div className="avatar" aria-hidden="true">{initials(session.name)}</div>
        <div>
          <h2 id="profile-name">{session.name}</h2>
          <span className="badge">{session.role}</span>
        </div>
        <button type="button" className="btn btn-ghost profile-logout" onClick={onLogout}>
          <Icon name="logout" size={16} /> Sign out
        </button>
      </div>

      <div className="info-grid">
        <div className="info-tile"><Icon name="mail" size={18} /><span>Email</span><strong id="profile-email">{session.email}</strong></div>
        <div className="info-tile"><Icon name="cake" size={18} /><span>Date of birth</span><strong id="profile-dob">{session.dateOfBirth || '-'}</strong></div>
        <div className="info-tile"><Icon name="user" size={18} /><span>Designation</span><strong>{session.role}</strong></div>
        <div className="info-tile"><Icon name="lock" size={18} /><span>Session expires</span><strong>{expires}</strong></div>
      </div>

      <div className="mini-stats">
        <div className="stat-card"><span className="stat-number">{ids.length}</span><span className="stat-label">Bookmarks</span></div>
        <div className="stat-card"><span className="stat-number">{events.length}</span><span className="stat-label">Calendar events</span></div>
      </div>
    </section>
  );
}
