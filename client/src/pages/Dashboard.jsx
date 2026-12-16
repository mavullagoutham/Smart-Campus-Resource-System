import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import LoadingSpinner from "../components/LoadingSpinner";

const Dashboard = () => {
  const { user } = useAuth();

  const [resources, setResources] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resourcesRes, bookingsRes] = await Promise.all([
          api.get("/resources", { params: { status: "available" } }),
          api.get("/bookings"),
        ]);
        setResources(resourcesRes.data);
        setBookings(bookingsRes.data);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const currentBookings = bookings.filter((b) =>
    ["pending", "approved"].includes(b.status)
  );

  const recentHistory = bookings
    .filter((b) => ["cancelled", "rejected", "completed"].includes(b.status))
    .slice(0, 3);

  const approvedBookings = bookings.filter((b) => b.status === "approved").length;
  const pendingBookings  = bookings.filter((b) => b.status === "pending").length;

  const getResourceIcon = (type) => {
    const icons = {
      "Sports Facility": "🏀",
      "Projector": "🎥",
      "Computer Lab": "💻",
      "Conference Room": "🏢",
      "Study Room": "📚",
      "Lab Equipment": "🔬",
      "Event Equipment": "🎤",
    };
    return icons[type] || "🏫";
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="user-dashboard">

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="user-dashboard-hero">
        <div className="user-hero-content">

          <div className="user-hero-text">
            <p className="user-hero-eyebrow">SMART CAMPUS · RESOURCE MANAGEMENT</p>
            <h1>{greeting()}, {user?.name?.split(" ")[0]} 👋</h1>
            <p className="user-hero-description">
              Find, explore and book campus resources whenever you need them.
              Everything you need is just a few clicks away.
            </p>
            <div className="user-hero-actions">
              <Link to="/resources" className="user-primary-action">
                Explore Resources <span>→</span>
              </Link>
              <Link to="/my-bookings" className="user-secondary-action">
                My Bookings
              </Link>
            </div>
            <p className="hero-supporting-note">
              <span aria-hidden="true">✓</span>
              One simple place to explore, book, and keep track of campus resources.
            </p>
          </div>

          <div className="user-hero-visual">
            <div className="hero-circle circle-one" />
            <div className="hero-circle circle-two" />
            <div className="hero-campus-icon">🏫</div>
            <span className="hero-floating-icon icon-one">📅</span>
            <span className="hero-floating-icon icon-two">✓</span>
          </div>

        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────── */}
      <section className="user-dashboard-section">
        <div className="user-section-heading">
          <div>
            <p className="user-section-eyebrow">YOUR ACTIVITY</p>
            <h2>Campus at a Glance</h2>
          </div>
        </div>

        <div className="user-stats-grid">
          <div className="user-stat-card">
            <div className="user-stat-icon resources-icon">🏫</div>
            <div className="user-stat-body">
              <span>Available Resources</span>
              <strong>{resources.length}</strong>
              <small>Ready to book</small>
            </div>
          </div>

          <div className="user-stat-card">
            <div className="user-stat-icon bookings-icon">📅</div>
            <div className="user-stat-body">
              <span>Total Bookings</span>
              <strong>{bookings.length}</strong>
              <small>All time</small>
            </div>
          </div>

          <div className="user-stat-card">
            <div className="user-stat-icon approved-icon">✓</div>
            <div className="user-stat-body">
              <span>Approved</span>
              <strong>{approvedBookings}</strong>
              <small>Confirmed requests</small>
            </div>
          </div>

          <div className="user-stat-card">
            <div className="user-stat-icon pending-icon">⏳</div>
            <div className="user-stat-body">
              <span>Pending</span>
              <strong>{pendingBookings}</strong>
              <small>Awaiting review</small>
            </div>
          </div>
        </div>
      </section>

      {/* ── AVAILABLE RESOURCES ────────────────────────────── */}
      <section className="user-dashboard-section">
        <div className="user-section-heading">
          <div>
            <p className="user-section-eyebrow">CAMPUS FACILITIES</p>
            <h2>Available Resources</h2>
            <p className="user-section-description">
              Facilities currently open for booking.
            </p>
          </div>
          <Link to="/resources" className="view-all-link">View All →</Link>
        </div>

        {resources.length === 0 ? (
          <div className="user-empty-card">
            <div>🔍</div>
            <h3>No resources available</h3>
            <p>There are currently no resources available for booking.</p>
          </div>
        ) : (
          <div className="dashboard-resource-grid">
            {resources.slice(0, 4).map((resource) => (
              <div className="dashboard-resource-card" key={resource._id}>
                <div className="dashboard-resource-image">
                  {resource.image ? (
                    <img src={resource.image} alt={resource.name} />
                  ) : (
                    <div className="resource-fallback-icon">
                      {getResourceIcon(resource.type)}
                    </div>
                  )}
                  <div className="dashboard-resource-status">
                    <StatusBadge status={resource.status} />
                  </div>
                </div>

                <div className="dashboard-resource-content">
                  <p className="dashboard-resource-type">{resource.type}</p>
                  <h3>{resource.name}</h3>
                  <div className="dashboard-resource-info">
                    <span>📍 {resource.location}</span>
                    {resource.capacity > 0 && <span>👥 {resource.capacity}</span>}
                  </div>
                  <Link to={`/resources/${resource._id}`} className="dashboard-resource-button">
                    View Details <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── CURRENT BOOKINGS ───────────────────────────────── */}
      <section className="user-dashboard-section">
        <div className="user-section-heading">
          <div>
            <p className="user-section-eyebrow">BOOKING ACTIVITY</p>
            <h2>Current Bookings</h2>
            <p className="user-section-description">
              Keep track of your active resource requests.
            </p>
          </div>
          <Link to="/my-bookings" className="view-all-link">View All →</Link>
        </div>

        {currentBookings.length === 0 ? (
          <div className="user-empty-card">
            <div>📅</div>
            <h3>No current bookings</h3>
            <p>You don't have any pending or approved bookings.</p>
            <Link to="/resources" className="empty-action-button">
              Find a Resource →
            </Link>
          </div>
        ) : (
          <div className="dashboard-booking-list">
            {currentBookings.slice(0, 3).map((booking) => (
              <div className="dashboard-booking-item" key={booking._id}>
                <div className="booking-item-icon">📅</div>
                <div className="booking-item-main">
                  <h3>{booking.resource?.name || "Resource removed"}</h3>
                  <p>{booking.resource?.type || "Campus Resource"}</p>
                </div>
                <div className="booking-item-details">
                  <span>📅 {booking.date}</span>
                  <span>🕒 {booking.startTime} – {booking.endTime}</span>
                </div>
                <div className="booking-item-status">
                  <StatusBadge status={booking.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── RECENT HISTORY ─────────────────────────────────── */}
      <section className="user-dashboard-section history-section">
        <div className="user-section-heading">
          <div>
            <p className="user-section-eyebrow">BOOKING HISTORY</p>
            <h2>Recent History</h2>
          </div>
          <Link to="/booking-history" className="view-all-link">Full History →</Link>
        </div>

        {recentHistory.length === 0 ? (
          <div className="user-history-empty">No previous booking history yet.</div>
        ) : (
          <div className="history-list">
            {recentHistory.map((booking) => (
              <div className="history-item" key={booking._id}>
                <div className="history-date">
                  <span>{booking.date}</span>
                </div>
                <div className="history-info">
                  <h3>{booking.resource?.name || "Resource removed"}</h3>
                  <p>{booking.startTime} – {booking.endTime}</p>
                </div>
                <StatusBadge status={booking.status} />
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default Dashboard;
