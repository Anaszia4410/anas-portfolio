// Small illustrated screens for the project rows. Pure markup + CSS (see "project mocks" in global.css).
// variant: 'web-trail' | 'phone-list' | 'phone-dashboard'

function Browser({ url, children }) {
  return (
    <div className="mock-browser">
      <div className="mock-bar">
        <span className="mock-dots"><i /><i /><i /></span>
        <span className="mock-url">{url}</span>
      </div>
      <div className="mock-screen">{children}</div>
    </div>
  );
}

function Phone({ children }) {
  return (
    <div className="mock-phone">
      <span className="mock-notch" />
      <div className="mock-screen">{children}</div>
    </div>
  );
}

export default function ProjectMock({ variant, tint }) {
  return (
    <div className="mock-stage" aria-hidden="true" style={{ '--tint': tint }}>
      {variant === 'web-trail' && (
        <Browser url="rahguzar.app">
          <div className="m-hero">
            <span className="m-kicker" />
            <span className="m-title">Explore Pakistan</span>
            <svg viewBox="0 0 200 60" className="m-trail" preserveAspectRatio="none">
              <path d="M0 58 L28 40 L46 48 L74 18 L96 34 L122 8 L148 30 L170 22 L200 44 L200 60 L0 60 Z" fill="var(--tint)" />
              <path d="M0 58 L28 40 L46 48 L74 18 L96 34 L122 8 L148 30 L170 22 L200 44" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="74" cy="18" r="3.5" fill="var(--accent)" />
              <circle cx="122" cy="8" r="3.5" fill="var(--accent)" />
              <circle cx="170" cy="22" r="3.5" fill="var(--accent)" />
            </svg>
          </div>
          <div className="m-cards">
            <span /><span /><span />
          </div>
        </Browser>
      )}

      {variant === 'phone-list' && (
        <Phone>
          <span className="m-app-title">Find a lawyer</span>
          <span className="m-search" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="m-person">
              <span className="m-avatar" />
              <span className="m-lines"><i /><i /></span>
              <span className="m-badge" />
            </div>
          ))}
          <span className="m-cta">Book consultation</span>
        </Phone>
      )}

      {variant === 'phone-dashboard' && (
        <Phone>
          <span className="m-app-title">Cases</span>
          <div className="m-stats">
            <span><b /><i>Ongoing</i></span>
            <span><b /><i>Decided</i></span>
          </div>
          <div className="m-chart">
            {[40, 70, 52, 88, 60, 76].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="m-row-line"><i /><i /></div>
          <div className="m-row-line"><i /><i /></div>
        </Phone>
      )}
    </div>
  );
}
