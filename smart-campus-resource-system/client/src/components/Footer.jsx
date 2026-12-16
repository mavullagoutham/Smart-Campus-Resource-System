const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-brand-icon" aria-label="Smart Campus icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 10.5L12 5L20 10.5V18.5C20 19.05 19.55 19.5 19 19.5H5C4.45 19.5 4 19.05 4 18.5V10.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M8.5 12.5H15.5V19.5H8.5V12.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M7 19.5H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>

          <div className="footer-brand-text">
            <span className="footer-brand-title">Smart Campus</span>
            <span className="footer-brand-subtitle">Resource System</span>
          </div>
        </div>

        <p className="footer-tagline">Simplifying campus resource management.</p>

        <div className="footer-divider" />

        <p className="footer-copy">
          © 2026 Smart Campus Resource System. All rights reserved.
        </p>

        <small>College Lab Project • 2026–27</small>
      </div>
    </footer>
  );
};

export default Footer;