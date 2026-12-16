import { useEffect, useState } from "react";
import api from "../../services/api";
import BookingCard from "../../components/BookingCard";
import LoadingSpinner from "../../components/LoadingSpinner";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/admin/stats");
        setStats(res.data);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="admin-dashboard-page">

      {/* ================= HERO ================= */}

      <section className="admin-resource-hero">

        <div className="admin-resource-hero-content">

          <div>
            <p className="admin-resource-eyebrow">
              SMART CAMPUS • ADMINISTRATION
            </p>

            <h1>
              Welcome back, Admin 👋
            </h1>

            <p>
              Manage campus resources, monitor bookings and
              keep track of maintenance activities from one place.
            </p>
          </div>

          <div className="admin-resource-hero-icon" aria-hidden="true">
            🏫
          </div>

        </div>

      </section>


      {/* ================= STATISTICS ================= */}

      <section className="admin-statistics">

        <div className="admin-section-heading">

          <div>
            <p className="admin-section-eyebrow">
              SYSTEM OVERVIEW
            </p>

            <h2>
              Campus at a Glance
            </h2>
          </div>

          <div className="live-indicator">
            <span></span>
            Live Data
          </div>

        </div>


        <div className="admin-stats-grid">

          <div className="admin-stat-card users-stat">

            <div className="admin-stat-icon">
              👥
            </div>

            <div className="admin-stat-content">
              <span>Total Users</span>
              <strong>{stats.totalUsers}</strong>
            </div>

          </div>


          <div className="admin-stat-card resources-stat">

            <div className="admin-stat-icon">
              🏢
            </div>

            <div className="admin-stat-content">
              <span>Total Resources</span>
              <strong>{stats.totalResources}</strong>
            </div>

          </div>


          <div className="admin-stat-card available-stat">

            <div className="admin-stat-icon">
              ✓
            </div>

            <div className="admin-stat-content">
              <span>Available Resources</span>
              <strong>{stats.availableResources}</strong>
            </div>

          </div>


          <div className="admin-stat-card maintenance-stat">

            <div className="admin-stat-icon">
              🔧
            </div>

            <div className="admin-stat-content">
              <span>Under Maintenance</span>
              <strong>{stats.underMaintenance}</strong>
            </div>

          </div>


          <div className="admin-stat-card bookings-stat">

            <div className="admin-stat-icon">
              📅
            </div>

            <div className="admin-stat-content">
              <span>Total Bookings</span>
              <strong>{stats.totalBookings}</strong>
            </div>

          </div>


          <div className="admin-stat-card pending-stat">

            <div className="admin-stat-icon">
              ⏳
            </div>

            <div className="admin-stat-content">
              <span>Pending Bookings</span>
              <strong>{stats.pendingBookings}</strong>
            </div>

          </div>


          <div className="admin-stat-card approved-stat">

            <div className="admin-stat-icon">
              ✓
            </div>

            <div className="admin-stat-content">
              <span>Approved Bookings</span>
              <strong>{stats.approvedBookings}</strong>
            </div>

          </div>


          <div className="admin-stat-card rejected-stat">

            <div className="admin-stat-icon">
              ✕
            </div>

            <div className="admin-stat-content">
              <span>Rejected Bookings</span>
              <strong>{stats.rejectedBookings}</strong>
            </div>

          </div>

        </div>

      </section>


      {/* ================= RECENT BOOKINGS ================= */}

      <section className="admin-recent-section">

        <div className="admin-section-heading">

          <div>

            <p className="admin-section-eyebrow">
              BOOKING ACTIVITY
            </p>

            <h2>
              Recent Bookings
            </h2>

            <p className="admin-section-description">
              Latest resource booking activity across the campus.
            </p>

          </div>

        </div>


        {stats.recentBookings.length === 0 ? (

          <div className="admin-empty-state">

            <div className="admin-empty-icon">
              📅
            </div>

            <h3>
              No bookings yet
            </h3>

            <p>
              Booking activity will appear here when users
              request campus resources.
            </p>

          </div>

        ) : (

          <div className="admin-bookings-layout">

            <div className="admin-booking-list">

              {stats.recentBookings.map((booking) => (
                <BookingCard
                  key={booking._id}
                  booking={booking}
                />
              ))}

            </div>


            <div className="admin-info-panel">

              <div className="info-panel-icon">
                📊
              </div>

              <h3>
                Booking Summary
              </h3>

              <p>
                Monitor booking activity and resource usage
                to maintain efficient campus management.
              </p>


              <div className="summary-row">
                <span>Approved</span>
                <strong>
                  {stats.approvedBookings}
                </strong>
              </div>


              <div className="summary-row">
                <span>Pending</span>
                <strong>
                  {stats.pendingBookings}
                </strong>
              </div>


              <div className="summary-row">
                <span>Rejected</span>
                <strong>
                  {stats.rejectedBookings}
                </strong>
              </div>

            </div>

          </div>

        )}

      </section>

    </div>
  );
};

export default AdminDashboard;