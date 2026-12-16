import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import StatusBadge from "../components/StatusBadge";

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await api.get("/bookings");
        setBookings(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load booking history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const historyBookings = useMemo(() => {
    return bookings.filter((booking) =>
      ["cancelled", "rejected", "completed"].includes(
        booking.status
      )
    );
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const text = search.trim().toLowerCase();

    return historyBookings.filter((booking) => {
      const resourceName =
        booking.resource?.name?.toLowerCase() || "";

      const purpose =
        booking.purpose?.toLowerCase() || "";

      const date =
        booking.date?.toLowerCase() || "";

      const matchesSearch =
        !text ||
        resourceName.includes(text) ||
        purpose.includes(text) ||
        date.includes(text);

      const matchesStatus =
        !statusFilter ||
        booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [
    historyBookings,
    search,
    statusFilter,
  ]);

  const rejectedCount = historyBookings.filter(
    (booking) => booking.status === "rejected"
  ).length;

  const cancelledCount = historyBookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  const completedCount = historyBookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page booking-history-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="history-hero">

        <div>
          <div className="history-eyebrow">
            SMART CAMPUS • BOOKING RECORDS
          </div>

          <h1>Booking History</h1>

          <p>
            Review your previous campus resource requests,
            cancelled bookings and completed activities.
          </p>
          <p className="hero-supporting-note">
            <span aria-hidden="true">✓</span>
            Your past campus bookings are easy to find and review.
          </p>
        </div>

        <div className="history-hero-icon">
          🕘
        </div>

      </section>


      <ErrorMessage message={error} />


      {/* =====================================================
          SUMMARY
          ===================================================== */}

      <section className="history-summary">

        <div className="history-summary-card">

          <div className="history-summary-icon">
            📋
          </div>

          <div>
            <span>Total History</span>
            <strong>
              {historyBookings.length}
            </strong>
          </div>

        </div>


        <div className="history-summary-card rejected">

          <div className="history-summary-icon">
            ×
          </div>

          <div>
            <span>Rejected</span>
            <strong>
              {rejectedCount}
            </strong>
          </div>

        </div>


        <div className="history-summary-card cancelled">

          <div className="history-summary-icon">
            ↩
          </div>

          <div>
            <span>Cancelled</span>
            <strong>
              {cancelledCount}
            </strong>
          </div>

        </div>


        <div className="history-summary-card completed">

          <div className="history-summary-icon">
            ✓
          </div>

          <div>
            <span>Completed</span>
            <strong>
              {completedCount}
            </strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH / FILTER
          ===================================================== */}

      <section className="history-filter-card">

        <div className="history-filter-heading">

          <div>
            <h2>Find in History</h2>

            <p>
              Search by resource, date or booking purpose.
            </p>
          </div>

          <div className="history-filter-icon">
            🔎
          </div>

        </div>


        <div className="history-filter-controls">

          <div className="history-search">

            <span>🔎</span>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search resource, date or purpose..."
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="history-clear-search"
              >
                ×
              </button>
            )}

          </div>


          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="history-status-filter"
          >
            <option value="">
              All Statuses
            </option>

            <option value="completed">
              Completed
            </option>

            <option value="rejected">
              Rejected
            </option>

            <option value="cancelled">
              Cancelled
            </option>

          </select>

        </div>

      </section>


      {/* =====================================================
          HISTORY LIST
          ===================================================== */}

      <section className="history-list-section">

        <div className="history-section-heading">

          <div>
            <div className="history-section-eyebrow">
              ACTIVITY RECORD
            </div>

            <h2>
              {filteredBookings.length}{" "}
              {filteredBookings.length === 1
                ? "Booking"
                : "Bookings"}
            </h2>

            <p>
              {search || statusFilter
                ? "Showing bookings matching your filters."
                : "Your previous campus resource activities."}
            </p>
          </div>

        </div>


        {filteredBookings.length === 0 ? (

          <div className="history-empty">

            <div className="history-empty-icon">
              🕘
            </div>

            <h3>
              No booking history found
            </h3>

            <p>
              {search || statusFilter
                ? "Try changing your search or status filter."
                : "Completed, rejected or cancelled bookings will appear here."}
            </p>

            {(search || statusFilter) && (
              <button
                className="history-clear-filter-btn"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            )}

          </div>

        ) : (

          <div className="history-booking-list">

            {filteredBookings.map((booking) => (

              <article
                className="history-booking-card"
                key={booking._id}
              >

                <div className="history-booking-icon">
                  🏫
                </div>


                <div className="history-booking-main">

                  <div className="history-booking-top">

                    <div>

                      <div className="history-resource-type">
                        {booking.resource?.type ||
                          "Campus Resource"}
                      </div>

                      <h3>
                        {booking.resource?.name ||
                          "Resource removed"}
                      </h3>

                    </div>

                    <StatusBadge
                      status={booking.status}
                    />

                  </div>


                  <div className="history-booking-details">

                    <span>
                      📅 {booking.date}
                    </span>

                    <span>
                      🕒 {booking.startTime} -{" "}
                      {booking.endTime}
                    </span>

                    <span>
                      📍{" "}
                      {booking.resource?.location ||
                        "Campus"}
                    </span>

                  </div>


                  <div className="history-purpose">

                    <span>
                      Purpose
                    </span>

                    <p>
                      {booking.purpose ||
                        "No purpose provided"}
                    </p>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>


      {/* =====================================================
          INFORMATION
          ===================================================== */}

      <section className="history-info">

        <div className="history-info-icon">
          💡
        </div>

        <div>

          <strong>
            About your booking history
          </strong>

          <p>
            This section keeps a record of previous booking
            activities. Active pending and approved requests
            remain available in My Bookings.
          </p>

        </div>

      </section>

    </div>
  );
};

export default BookingHistory;