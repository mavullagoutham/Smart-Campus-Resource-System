import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/* ── tiny inline SVG icons (no extra dependency) ── */
const Icon = {
  resources: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="7" height="7" rx="1.5"/>
      <rect x="11" y="3" width="7" height="7" rx="1.5"/>
      <rect x="2" y="12" width="7" height="7" rx="1.5"/>
      <rect x="11" y="12" width="7" height="7" rx="1.5"/>
    </svg>
  ),
  dashboard: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5 10 3l7 7.5"/>
      <path d="M5 9v8h4v-4h2v4h4V9"/>
    </svg>
  ),
  bookings: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="14" height="14" rx="2"/>
      <path d="M3 8h14M7 2v3M13 2v3M7 12h2M11 12h2M7 15h2"/>
    </svg>
  ),
  history: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10a7 7 0 1 0 7-7"/>
      <path d="M3 6V3m0 3H6"/>
      <path d="M10 6v5l3 2"/>
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2l2.4 4.8 5.3.8-3.85 3.75.91 5.3L10 14.1l-4.76 2.55.91-5.3L2.3 7.6l5.3-.8z"/>
    </svg>
  ),
  login: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"/>
      <path d="M8 14l4-4-4-4"/>
      <path d="M2 10h10"/>
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>
      <path d="M12 14l4-4-4-4"/>
      <path d="M8 10h10"/>
    </svg>
  ),
  about: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="7.5"/>
      <path d="M10 9v4m0-7h.01"/>
    </svg>
  ),
  guidelines: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h11M6 8h11M6 12h7M6 16h7"/>
      <path d="m2.5 4 .7.7L4.5 3M2.5 8l.7.7 1.3-1.7M2.5 12l.7.7 1.3-1.7M2.5 16l.7.7 1.3-1.7"/>
    </svg>
  ),
  help: (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7.8 7.5a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 2-2.2 3.3" />
      <path d="M10 14.5h.01" />
    </svg>
  ),
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef(null);

  const handleLogout = async () => {
    const confirmed = window.confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    try {
      await logout();
      setMenuOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      window.alert(
        error.response?.data?.message ||
          "Unable to log out. Please check your connection and try again."
      );
    }
  };

  const closeMenu = () => setMenuOpen(false);

  /* close drawer on Escape */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeMenu(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active" : "");

  return (
    <>
      <nav className="navbar">

        {/* ── BRAND ─────────────────────────────────────── */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-logo-mark">
            <svg viewBox="0 0 32 32" fill="none">
              {/* Stylised building / campus mark */}
              <rect x="4" y="14" width="24" height="14" rx="2" fill="white" fillOpacity="0.9"/>
              <rect x="9" y="8"  width="14" height="8"  rx="1.5" fill="white" fillOpacity="0.7"/>
              <rect x="13" y="3" width="6"  height="7"  rx="1" fill="white" fillOpacity="0.5"/>
              {/* windows */}
              <rect x="8"  y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
              <rect x="14" y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
              <rect x="20" y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
              <rect x="11" y="10" width="3" height="3" rx="0.5" fill="#1e3a8a" fillOpacity="0.6"/>
              <rect x="18" y="10" width="3" height="3" rx="0.5" fill="#1e3a8a" fillOpacity="0.6"/>
            </svg>
          </span>
          <span className="navbar-brand-text">
            <span className="brand-name">Smart Campus</span>
            <span className="brand-tagline">Resource System</span>
          </span>
        </Link>

        {/* ── DESKTOP LINKS ─────────────────────────────── */}
        <div className="navbar-links">
          <NavLink to="/resources" className={navLinkClass}>
            <span className="nav-icon">{Icon.resources}</span>
            Resources
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            <span className="nav-icon">{Icon.about}</span>
            About
          </NavLink>
          <NavLink to="/guidelines" className={navLinkClass}>
            <span className="nav-icon">{Icon.guidelines}</span>
            Guidelines
          </NavLink>
          <NavLink to="/help" className={navLinkClass}>
            <span className="nav-icon">{Icon.help}</span>
            Help &amp; Contact
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              <span className="nav-icon">{Icon.dashboard}</span>
              Dashboard
            </NavLink>
          )}
          {user && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              <span className="nav-icon">{Icon.bookings}</span>
              My Bookings
            </NavLink>
          )}
          {user && (
            <NavLink to="/booking-history" className={navLinkClass}>
              <span className="nav-icon">{Icon.history}</span>
              History
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={({ isActive }) => "nav-link nav-admin-link" + (isActive ? " active" : "")}>
              <span className="nav-icon">{Icon.admin}</span>
              Admin
            </NavLink>
          )}

          {!user && (
            <NavLink to="/login" className={navLinkClass}>
              <span className="nav-icon">{Icon.login}</span>
              Login
            </NavLink>
          )}
          {!user && (
            <NavLink to="/register" className="nav-link nav-register-btn">
              Register
            </NavLink>
          )}
        </div>

        {/* ── USER SECTION ──────────────────────────────── */}
        {user && (
          <div className="navbar-user">
            <NavLink to="/profile" className={({ isActive }) => "nav-user-profile" + (isActive ? " active" : "")}>
              <span className="nav-avatar">{user.name?.charAt(0).toUpperCase()}</span>
              <span className="nav-user-name">{user.name}</span>
            </NavLink>
            <div className="nav-divider" />
            <button className="nav-logout-btn" onClick={handleLogout} title="Logout">
              <span className="nav-icon">{Icon.logout}</span>
              Logout
            </button>
          </div>
        )}

        {/* ── HAMBURGER ─────────────────────────────────── */}
        <button
          className={`navbar-hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE DRAWER ─────────────────────────────────── */}
      {menuOpen && <div className="navbar-mobile-overlay" onClick={closeMenu} />}

      <div
        className={`navbar-mobile-menu${menuOpen ? " open" : ""}`}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Drawer header */}
        <div className="navbar-mobile-header">
          <span className="mobile-header-logo">
            <svg viewBox="0 0 32 32" fill="none" width="26" height="26">
              <rect x="4" y="14" width="24" height="14" rx="2" fill="white" fillOpacity="0.9"/>
              <rect x="9" y="8"  width="14" height="8"  rx="1.5" fill="white" fillOpacity="0.7"/>
              <rect x="13" y="3" width="6"  height="7"  rx="1" fill="white" fillOpacity="0.5"/>
              <rect x="8"  y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
              <rect x="14" y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
              <rect x="20" y="18" width="4" height="5" rx="0.8" fill="#1e3a8a"/>
            </svg>
          </span>
          <div className="mobile-header-text">
            <span className="brand-name">Smart Campus</span>
            <span className="mobile-header-sub">Resource System</span>
          </div>
          <button className="navbar-mobile-close" onClick={closeMenu} aria-label="Close menu">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" width="16" height="16">
              <path d="M4 4l12 12M16 4L4 16"/>
            </svg>
          </button>
        </div>

        {/* Section label */}
        <p className="mobile-section-label">NAVIGATION</p>

        {/* Links */}
        <div className="navbar-mobile-links">
          <NavLink to="/resources" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
            <span className="mobile-link-icon">{Icon.resources}</span>
            Resources
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
            <span className="mobile-link-icon">{Icon.about}</span>
            About
          </NavLink>
          <NavLink
            to="/help"
            className={({ isActive }) =>
              "mobile-link" + (isActive ? " active" : "")
            }
            onClick={closeMenu}
          >
            <span className="mobile-link-icon">{Icon.help}</span>
            Help &amp; Contact
          </NavLink>
          <NavLink to="/guidelines" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
            <span className="mobile-link-icon">{Icon.guidelines}</span>
            Guidelines
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
                <span className="mobile-link-icon">{Icon.dashboard}</span>
                Dashboard
              </NavLink>
              <NavLink to="/my-bookings" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
                <span className="mobile-link-icon">{Icon.bookings}</span>
                My Bookings
              </NavLink>
              <NavLink to="/booking-history" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
                <span className="mobile-link-icon">{Icon.history}</span>
                History
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="10" cy="7" r="3.5"/>
                    <path d="M2.5 18c0-4 3.4-7 7.5-7s7.5 3 7.5 7"/>
                  </svg>
                </span>
                Profile
              </NavLink>
            </>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={({ isActive }) => "mobile-link mobile-admin-link" + (isActive ? " active" : "")} onClick={closeMenu}>
              <span className="mobile-link-icon">{Icon.admin}</span>
              Admin Panel
            </NavLink>
          )}
          {!user && (
            <>
              <NavLink to="/login" className={({ isActive }) => "mobile-link" + (isActive ? " active" : "")} onClick={closeMenu}>
                <span className="mobile-link-icon">{Icon.login}</span>
                Login
              </NavLink>
              <NavLink to="/register" className="mobile-link mobile-register-link" onClick={closeMenu}>
                <span className="mobile-link-icon">✨</span>
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* User footer */}
        {user && (
          <div className="navbar-mobile-footer">
            <div className="mobile-user-info">
              <span className="mobile-avatar">{user.name?.charAt(0).toUpperCase()}</span>
              <div>
                <strong>{user.name}</strong>
                <small>{user.email}</small>
              </div>
            </div>
            <button className="mobile-logout-btn" onClick={handleLogout}>
              <span>{Icon.logout}</span>
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
