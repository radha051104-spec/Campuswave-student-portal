import Icon from '../Icon';

// Centered "ocean" layout shared by the login, register and forgot-password pages:
// animated waves at the bottom, a frosted-glass card in the middle, feature chips underneath.
export default function AuthShell({ children }) {
  return (
    <div className="wave-page">
      <div className="wave-bg" aria-hidden="true">
        <span className="bubble bubble-1" />
        <span className="bubble bubble-2" />
        <span className="bubble bubble-3" />
        <svg className="wave wave-back" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,224L48,208C96,192,192,160,288,170.7C384,181,480,235,576,234.7C672,235,768,181,864,160C960,139,1056,149,1152,170.7C1248,192,1344,224,1392,240L1440,256L1440,320L0,320Z" />
        </svg>
        <svg className="wave wave-front" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,160L60,170.7C120,181,240,203,360,208C480,213,600,203,720,181.3C840,160,960,128,1080,133.3C1200,139,1320,181,1380,202.7L1440,224L1440,320L0,320Z" />
        </svg>
      </div>

      <header className="wave-brand">
        <span className="brand-mark"><Icon name="book" size={22} /></span>
        <div>
          <div className="brand-name">CampusWave</div>
          <div className="brand-tag">Learn smarter, one wave at a time</div>
        </div>
      </header>

      <main className="wave-card">{children}</main>

      <ul className="wave-chips">
        <li><Icon name="bookmark" size={15} /> Save courses</li>
        <li><Icon name="calendar" size={15} /> Plan your weeks</li>
        <li><Icon name="award" size={15} /> Track credits</li>
      </ul>
    </div>
  );
}
