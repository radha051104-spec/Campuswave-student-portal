import { useEffect, useState } from 'react';
import Icon from './components/Icon';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import CoursesPage from './pages/CoursesPage';
import BookmarksPage from './pages/BookmarksPage';
import CalendarPage from './pages/CalendarPage';
import CreditsPage from './pages/CreditsPage';
import ProfilePage from './pages/ProfilePage';
import { getSession, logout } from './services/authService';

const TABS = [
  { key: 'courses', label: 'Courses', icon: 'book' },
  { key: 'bookmarks', label: 'Bookmarks', icon: 'bookmark' },
  { key: 'calendar', label: 'Calendar', icon: 'calendar' },
  { key: 'credits', label: 'Credits', icon: 'award' },
  { key: 'profile', label: 'Profile', icon: 'user' }
];

export default function App() {
  const [session, setSession] = useState(() => getSession());
  const [authView, setAuthView] = useState('login'); // login | register | forgot
  const [page, setPage] = useState('courses');
  const [notice, setNotice] = useState('');

  // The API client announces an expired token; return to the login page
  useEffect(() => {
    const onExpired = () => {
      setSession(null);
      setAuthView('login');
      setNotice('Your session expired. Please sign in again.');
    };
    window.addEventListener('session-expired', onExpired);
    return () => window.removeEventListener('session-expired', onExpired);
  }, []);

  function handleLoggedIn(newSession) {
    setSession(newSession);
    setPage('courses');
    setNotice('');
  }

  function handleLogout() {
    logout();
    setSession(null);
    setAuthView('login');
    setNotice('');
  }

  if (!session) {
    if (authView === 'register') {
      return (
        <RegisterPage
          onShowLogin={() => setAuthView('login')}
          onRegistered={() => {
            setNotice('');
            setAuthView('login');
          }}
        />
      );
    }
    if (authView === 'forgot') {
      return (
        <ForgotPasswordPage
          onBackToLogin={() => setAuthView('login')}
          onReset={(text) => {
            setNotice(text);
            setAuthView('login');
          }}
        />
      );
    }
    return (
      <LoginPage
        notice={notice}
        onLoggedIn={handleLoggedIn}
        onShowRegister={() => setAuthView('register')}
        onShowForgot={() => setAuthView('forgot')}
      />
    );
  }

  return (
    <div className="shell">
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-brand">
            <span className="logo-dot"><Icon name="book" size={18} /></span>
            CampusWave
          </div>

          <nav className="nav-tabs" aria-label="Main">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.key}
                id={`nav-${tab.key}`}
                className={`tab${page === tab.key ? ' active' : ''}`}
                aria-current={page === tab.key ? 'page' : undefined}
                onClick={() => setPage(tab.key)}
              >
                <Icon name={tab.icon} size={16} /> {tab.label}
              </button>
            ))}
          </nav>

          <div className="nav-user">
            <span id="nav-user" className="user-chip">
              {session.name} <span className="badge">{session.role}</span>
            </span>
            <button type="button" id="nav-logout" className="btn btn-outline-light" onClick={handleLogout}>
              <Icon name="logout" size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="stage">
        {page === 'courses' && <CoursesPage session={session} />}
        {page === 'bookmarks' && <BookmarksPage session={session} />}
        {page === 'calendar' && <CalendarPage session={session} />}
        {page === 'credits' && <CreditsPage session={session} />}
        {page === 'profile' && <ProfilePage session={session} onLogout={handleLogout} />}
      </main>

      <footer className="foot">CampusWave &middot; Student Portal</footer>
    </div>
  );
}
