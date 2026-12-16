import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    setLoading(true);
    setError("");

    try {
      // Keep the existing backend endpoint.
      const res = await api.get("/admin/bookings");
      setBookings(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId, status) => {
    const action =
      status === "approved"
        ? "approve"
        : status === "rejected"
        ? "reject"
        : "cancel";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this booking?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await api.put(
        `/admin/bookings/${bookingId}/status`,
        { status }
      );

      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update booking."
      );
    }
  };

  /*
   * Filter bookings on the client side.
   * This lets the statistics remain based on all bookings.
   */
  const filteredBookings = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesStatus =
        !statusFilter ||
        booking.status === statusFilter;

      const matchesSearch =
        !searchText ||
        booking.user?.name
          ?.toLowerCase()
          .includes(searchText) ||
        booking.resource?.name
          ?.toLowerCase()
          .includes(searchText) ||
        booking.resource?.type
          ?.toLowerCase()
          .includes(searchText) ||
        booking.date
          ?.toLowerCase()
          .includes(searchText) ||
        booking.purpose
          ?.toLowerCase()
          .includes(searchText);

      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, search]);

  // Statistics
  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (b) => b.status === "pending"
  ).length;

  const approvedBookings = bookings.filter(
    (b) => b.status === "approved"
  ).length;

  const rejectedBookings = bookings.filter(
    (b) => b.status === "rejected"
  ).length;

  const cancelledBookings = bookings.filter(
    (b) => b.status === "cancelled"
  ).length;

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "pending-stat";

      case "approved":
        return "approved-stat";

      case "rejected":
        return "rejected-stat";

      case "cancelled":
        return "cancelled-stat";

      default:
        return "";
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page admin-bookings-page admin-resource-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="admin-resource-hero">
        <div className="admin-resource-hero-content">
          <div>
            <p className="admin-resource-eyebrow">
              SMART CAMPUS • BOOKING ADMINISTRATION
            </p>

            <h1>Manage Bookings</h1>

            <p>
              Review, approve and manage campus resource booking
              requests from one place.
            </p>
          </div>

          <div className="admin-resource-hero-icon" aria-hidden="true">
            📋
          </div>
        </div>
      </section>

      <div className="admin-resource-heading">
        <div>
          <p className="admin-section-eyebrow">BOOKING MANAGEMENT</p>
          <h2>Booking Requests</h2>
          <p>Review and manage campus resource booking activity.</p>
        </div>
      </div>

      {/* =====================================================
          ERROR
          ===================================================== */}

      <ErrorMessage message={error} />


      {/* =====================================================
          STATISTICS
          ===================================================== */}

      <section className="admin-booking-stats">

        <div className="admin-booking-stat-card total-booking-stat">

          <div className="admin-booking-stat-icon">
            📋
          </div>

          <div>
            <span>Total Bookings</span>
            <strong>{totalBookings}</strong>
          </div>

        </div>


        <div className="admin-booking-stat-card pending-booking-stat">

          <div className="admin-booking-stat-icon">
            ⏳
          </div>

          <div>
            <span>Pending</span>
            <strong>{pendingBookings}</strong>
          </div>

        </div>


        <div className="admin-booking-stat-card approved-booking-stat">

          <div className="admin-booking-stat-icon">
            ✓
          </div>

          <div>
            <span>Approved</span>
            <strong>{approvedBookings}</strong>
          </div>

        </div>


        <div className="admin-booking-stat-card rejected-booking-stat">

          <div className="admin-booking-stat-icon">
            ✕
          </div>

          <div>
            <span>Rejected</span>
            <strong>{rejectedBookings}</strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH / FILTER
          ===================================================== */}

      <section className="admin-booking-filter-card">

        <div className="admin-booking-filter-heading">

          <div>
            <h2>Find a Booking</h2>

            <p>
              Search by user, resource, date or booking purpose.
            </p>
          </div>

          <div className="admin-booking-filter-icon">
            🔎
          </div>

        </div>


        <div className="admin-booking-filters">

          <div className="admin-booking-search">

            <span>🔎</span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user, resource, date or purpose..."
            />

            {search && (
              <button
                type="button"
                className="admin-booking-clear"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}

          </div>


          <select
            className="admin-booking-status-filter"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>

        </div>

      </section>


      {/* =====================================================
          BOOKING LIST
          ===================================================== */}

      <section className="admin-booking-list-section">

        <div className="admin-booking-section-heading">

          <div>
            <div className="admin-booking-section-eyebrow">
              BOOKING REQUESTS
            </div>

            <h2>
              {filteredBookings.length}{" "}
              {filteredBookings.length === 1
                ? "Booking"
                : "Bookings"}
            </h2>

            <p>
              {search || statusFilter
                ? "Showing bookings that match your filters."
                : "All campus resource booking requests."}
            </p>
          </div>

        </div>


        {filteredBookings.length === 0 ? (

          <div className="admin-booking-empty">

            <div className="admin-booking-empty-icon">
              📅
            </div>

            <h3>No bookings found</h3>

            <p>
              Try changing your search or status filter.
            </p>

            {(search || statusFilter) && (
              <button
                className="admin-clear-filters-btn"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("");
                }}
              >
                Clear Filters
              </button>
            )}

          </div>

        ) : (

          <div className="admin-booking-table-wrapper">

            <table className="admin-booking-table">

              <thead>
                <tr>
                  <th>User</th>
                  <th>Resource</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>


              <tbody>

                {filteredBookings.map((booking) => (

                  <tr key={booking._id}>

                    {/* User */}
                    <td>

                      <div className="admin-booking-user">

                        <div className="admin-booking-avatar">
                          {booking.user?.name
                            ?.charAt(0)
                            ?.toUpperCase() || "U"}
                        </div>

                        <div>
                          <strong>
                            {booking.user?.name ||
                              "Unknown User"}
                          </strong>

                          <small>
                            {booking.user?.role || "User"}
                          </small>
                        </div>

                      </div>

                    </td>


                    {/* Resource */}
                    <td>

                      <div className="admin-booking-resource">

                        <strong>
                          {booking.resource?.name ||
                            "Resource removed"}
                        </strong>

                        <small>
                          {booking.resource?.type ||
                            "Campus Resource"}
                        </small>

                      </div>

                    </td>


                    {/* Date */}
                    <td>

                      <div className="admin-booking-date">
                        📅
                        <span>
                          {booking.date}
                        </span>
                      </div>

                    </td>


                    {/* Time */}
                    <td>

                      <div className="admin-booking-time">
                        🕐
                        <span>
                          {booking.startTime} -{" "}
                          {booking.endTime}
                        </span>
                      </div>

                    </td>


                    {/* Purpose */}
                    <td>

                      <div
                        className="admin-booking-purpose"
                        title={booking.purpose}
                      >
                        {booking.purpose || "—"}
                      </div>

                    </td>


                    {/* Status */}
                    <td>

                      <StatusBadge
                        status={booking.status}
                      />

                    </td>


                    {/* Actions */}
                    <td>

                      <div className="admin-booking-actions">

                        {booking.status === "pending" && (
                          <>
                            <button
                              className="admin-approve-btn"
                              onClick={() =>
                                handleStatusChange(
                                  booking._id,
                                  "approved"
                                )
                              }
                            >
                              ✓ Approve
                            </button>

                            <button
                              className="admin-reject-btn"
                              onClick={() =>
                                handleStatusChange(
                                  booking._id,
                                  "rejected"
                                )
                              }
                            >
                              ✕ Reject
                            </button>
                          </>
                        )}

                        {booking.status === "approved" && (
                          <button
                            className="admin-cancel-booking-btn"
                            onClick={() =>
                              handleStatusChange(
                                booking._id,
                                "cancelled"
                              )
                            }
                          >
                            Cancel
                          </button>
                        )}

                        {booking.status === "rejected" && (
                          <span className="admin-action-completed">
                            Rejected
                          </span>
                        )}

                        {booking.status === "cancelled" && (
                          <span className="admin-action-completed">
                            Cancelled
                          </span>
                        )}

                        {booking.status === "completed" && (
                          <span className="admin-action-completed">
                            Completed
                          </span>
                        )}

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>


      {/* =====================================================
          SUMMARY
          ===================================================== */}

      <section className="admin-booking-summary">

        <div className="admin-booking-summary-icon">
          📊
        </div>

        <div>

          <strong>Booking Overview</strong>

          <p>
            {pendingBookings > 0
              ? `You currently have ${pendingBookings} pending booking${
                  pendingBookings > 1 ? "s" : ""
                } waiting for review.`
              : "There are no pending bookings requiring approval."}
          </p>

        </div>

        <div className="admin-booking-summary-counts">

          <span>
            Pending <strong>{pendingBookings}</strong>
          </span>

          <span>
            Approved <strong>{approvedBookings}</strong>
          </span>

          <span>
            Rejected <strong>{rejectedBookings}</strong>
          </span>

        </div>

      </section>

    </div>
  );
};

export default ManageBookings;