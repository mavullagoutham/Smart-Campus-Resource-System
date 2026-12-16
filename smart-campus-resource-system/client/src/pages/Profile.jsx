import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";

const Profile = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await api.get("/bookings");
        setBookings(response.data || []);
      } catch (error) {
        console.error("Failed to load profile bookings:", error);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  if (loading) return <LoadingSpinner />;

  const totalBookings    = bookings.length;
  const approvedBookings = bookings.filter((b) => b.status === "approved").length;
  const pendingBookings  = bookings.filter((b) => b.status === "pending").length;
  const historyBookings  = bookings.filter((b) =>
    ["rejected", "cancelled", "completed"].includes(b.status)
  ).length;

  const getRoleName = (role) => {
    if (role === "admin")   return "Administrator";
    if (role === "faculty") return "Faculty";
    return "Student";
  };

  const getProfileImage = (role) => {
    switch (role?.toLowerCase()) {
      case "student": return "/Gallery/Student.png";
      case "faculty": return "/Gallery/Teacher.png";
      case "admin":   return "/Gallery/Admin.png";
      default:        return "/Gallery/Student.png";
    }
  };

  const getInitials = (name = "") =>
    name.trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0)).join("").toUpperCase();

  const recentBookings = [...bookings]
    .filter((b) =>
      ["approved", "pending", "rejected", "cancelled", "completed"].includes(b.status)
    )
    .slice(0, 4);

  const statusColor = {
    approved:  { bg: "#ecfdf5", color: "#047857", border: "#a7f3d0" },
    pending:   { bg: "#fffbeb", color: "#b45309", border: "#fde68a" },
    rejected:  { bg: "#fef2f2", color: "#b91c1c", border: "#fecaca" },
    cancelled: { bg: "#f8fafc", color: "#64748b", border: "#e2e8f0" },
    completed: { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe" },
  };

  return (
    <div className="profile-modern-page">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <header className="profile-modern-header">
        <div>
          <span className="profile-modern-eyebrow">SMART CAMPUS · ACCOUNT CENTER</span>
          <h1>My Profile</h1>
          <p>Manage your campus identity, activity and account information.</p>
        </div>
        <div className="profile-header-badge">
          <span className="profile-status-dot" />
          Account Active
        </div>
      </header>

      {/* ── MAIN LAYOUT ────────────────────────────────────── */}
      <main className="profile-modern-layout">

        {/* ── LEFT: IDENTITY CARD ─────────────────────────── */}
        <aside className="profile-identity-card">

          {/* Role image */}
          <div className="profile-image-wrapper">
            <img
              src={getProfileImage(user?.role)}
              alt={`${user?.role || "User"} profile`}
              className="profile-role-image"
            />
          </div>

          {/* User info */}
          <div className="profile-identity-content">
            <div className="profile-avatar-initials">{getInitials(user?.name)}</div>
            <h2>{user?.name || "Campus User"}</h2>
            <p className="profile-identity-role">
              {user?.role === "admin" ? "🛡️" : "🎓"} {getRoleName(user?.role)}
            </p>
            <p className="profile-identity-email">{user?.email}</p>
            <div className="profile-active-status">
              <span />
              Active account
            </div>
          </div>

          <div className="profile-identity-divider" />

          {/* Account details */}
          <div className="profile-identity-details">
            <div>
              <span>ACCOUNT TYPE</span>
              <strong>{getRoleName(user?.role)}</strong>
            </div>
            <div>
              <span>ACCESS LEVEL</span>
              <strong>{user?.role === "admin" ? "Administrator" : "Campus User"}</strong>
            </div>
          </div>

          <Link to="/resources" className="profile-primary-button">
            Explore Campus Resources
            <span>→</span>
          </Link>

        </aside>

        {/* ── RIGHT: CONTENT ──────────────────────────────── */}
        <section className="profile-modern-content">

          {/* Welcome banner */}
          <div className="profile-welcome-card">
            <div>
              <span className="profile-section-label">WELCOME BACK</span>
              <h2>Hello, {user?.name?.split(" ")[0] || "User"} 👋</h2>
              <p>Here's an overview of your Smart Campus account and recent booking activity.</p>
            </div>
            <div className="profile-welcome-icon">🏫</div>
          </div>

          {/* ── STATS ─────────────────────────────────────── */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>ACCOUNT ACTIVITY</span>
                <h2>Campus Overview</h2>
              </div>
              <Link to="/booking-history">View History →</Link>
            </div>

            <div className="profile-stat-cards">
              <div className="profile-stat-card blue">
                <div className="profile-stat-icon">📋</div>
                <div className="profile-stat-body">
                  <span>Total Bookings</span>
                  <strong>{totalBookings}</strong>
                  <small>All requests</small>
                </div>
              </div>

              <div className="profile-stat-card green">
                <div className="profile-stat-icon">✓</div>
                <div className="profile-stat-body">
                  <span>Approved</span>
                  <strong>{approvedBookings}</strong>
                  <small>Confirmed</small>
                </div>
              </div>

              <div className="profile-stat-card yellow">
                <div className="profile-stat-icon">⏳</div>
                <div className="profile-stat-body">
                  <span>Pending</span>
                  <strong>{pendingBookings}</strong>
                  <small>Under review</small>
                </div>
              </div>

              <div className="profile-stat-card purple">
                <div className="profile-stat-icon">🕘</div>
                <div className="profile-stat-body">
                  <span>History</span>
                  <strong>{historyBookings}</strong>
                  <small>Past activities</small>
                </div>
              </div>
            </div>
          </section>

          {/* ── RECENT ACTIVITY ───────────────────────────── */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>RECENT ACTIVITY</span>
                <h2>Your Booking Activity</h2>
              </div>
              <Link to="/my-bookings">My Bookings →</Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="profile-empty-activity">
                <div>📅</div>
                <h3>No recent activity</h3>
                <p>Your booking activity will appear here.</p>
                <Link to="/resources">Find a Resource →</Link>
              </div>
            ) : (
              <div className="profile-activity-list">
                {recentBookings.map((booking) => {
                  const sc = statusColor[booking.status] || statusColor.cancelled;
                  return (
                    <div className="profile-activity-item" key={booking._id}>
                      <div className="profile-activity-resource-icon">🏫</div>
                      <div className="profile-activity-main">
                        <strong>{booking.resource?.name || "Resource"}</strong>
                        <span>
                          {booking.date} · {booking.startTime} – {booking.endTime}
                        </span>
                      </div>
                      <span
                        className="profile-booking-status"
                        style={{
                          background: sc.bg,
                          color: sc.color,
                          border: `1px solid ${sc.border}`,
                        }}
                      >
                        {booking.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* ── QUICK ACCESS ──────────────────────────────── */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>QUICK ACCESS</span>
                <h2>Campus Operations</h2>
              </div>
            </div>

            <div className="profile-quick-grid">
              <Link to="/resources" className="profile-quick-card">
                <div className="quick-card-icon blue">🏫</div>
                <div className="profile-quick-body">
                  <h3>Resources</h3>
                  <p>Browse available campus facilities.</p>
                </div>
                <span className="profile-quick-arrow">→</span>
              </Link>

              <Link to="/my-bookings" className="profile-quick-card">
                <div className="quick-card-icon purple">📅</div>
                <div className="profile-quick-body">
                  <h3>My Bookings</h3>
                  <p>Manage your current requests.</p>
                </div>
                <span className="profile-quick-arrow">→</span>
              </Link>

              <Link to="/booking-history" className="profile-quick-card">
                <div className="quick-card-icon green">🕘</div>
                <div className="profile-quick-body">
                  <h3>Booking History</h3>
                  <p>Review your previous activities.</p>
                </div>
                <span className="profile-quick-arrow">→</span>
              </Link>
            </div>
          </section>

          {/* ── ACCOUNT SECURITY ──────────────────────────── */}
          <section className="profile-system-card">
            <div className="profile-system-icon">🛡️</div>
            <div className="profile-system-content">
              <span>SMART CAMPUS ACCOUNT</span>
              <h2>Your account is protected</h2>
              <p>
                Access to Smart Campus is controlled through authenticated
                login and role-based permissions.
              </p>
              <div className="profile-system-tags">
                <span>✓ Authenticated Access</span>
                <span>✓ Role-Based Access</span>
                <span>✓ Secure Session</span>
                <span>✓ MongoDB</span>
              </div>
            </div>
            <div className="profile-secure-badge">
              <span />
              Secure
            </div>
          </section>

        </section>
      </main>
    </div>
  );
};

export default Profile;
