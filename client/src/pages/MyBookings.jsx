import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import BookingCard from "../components/BookingCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/bookings");

      setBookings(
        res.data.filter((b) =>
          ["pending", "approved"].includes(b.status)
        )
      );
    } catch (err) {
      setError("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    try {
      await api.put(`/bookings/${bookingId}`, {
        status: "cancelled",
      });

      fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not cancel booking."
      );
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const approvedCount = bookings.filter(
    (b) => b.status === "approved"
  ).length;

  const pendingCount = bookings.filter(
    (b) => b.status === "pending"
  ).length;

  return (
    <div className="my-bookings-page">

      {/* HERO */}

      <section className="my-bookings-hero">

        <div>

          <p className="my-bookings-eyebrow">
            SMART CAMPUS • BOOKING MANAGEMENT
          </p>

          <h1>
            My Bookings
          </h1>

          <p className="my-bookings-subtitle">
            Track your active resource requests,
            approvals and upcoming campus activities.
          </p>
          <p className="hero-supporting-note">
            <span aria-hidden="true">✓</span>
            Follow every request from submission to its final decision.
          </p>

        </div>

        <div className="my-bookings-hero-icon">
          📅
        </div>

      </section>


      {/* SUMMARY */}

      <section className="booking-summary-grid">

        <div className="booking-summary-card blue">

          <div className="booking-summary-icon">
            📋
          </div>

          <div>
            <span>Active Bookings</span>
            <strong>{bookings.length}</strong>
          </div>

        </div>


        <div className="booking-summary-card green">

          <div className="booking-summary-icon">
            ✓
          </div>

          <div>
            <span>Approved</span>
            <strong>{approvedCount}</strong>
          </div>

        </div>


        <div className="booking-summary-card yellow">

          <div className="booking-summary-icon">
            ⏳
          </div>

          <div>
            <span>Pending Approval</span>
            <strong>{pendingCount}</strong>
          </div>

        </div>

      </section>


      {/* ERROR */}

      {error && (
        <div className="my-bookings-error">
          <ErrorMessage message={error} />
        </div>
      )}


      {/* BOOKINGS */}

      <section className="my-bookings-section">

        <div className="my-bookings-section-heading">

          <div>

            <p>
              YOUR ACTIVITY
            </p>

            <h2>
              Current Bookings
            </h2>

            <span>
              Your pending and approved resource requests.
            </span>

          </div>


          <Link
            to="/resources"
            className="my-bookings-find-button"
          >
            Find a Resource →
          </Link>

        </div>


        {bookings.length === 0 ? (

          <div className="my-bookings-empty">

            <div className="empty-booking-icon">
              📅
            </div>

            <h3>
              No active bookings
            </h3>

            <p>
              You don't have any pending or approved
              bookings at the moment.
            </p>

            <Link
              to="/resources"
              className="booking-primary-action"
            >
              Explore Campus Resources →
            </Link>

          </div>

        ) : (

          <div className="modern-booking-grid">

            {bookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                onCancel={handleCancel}
              />
            ))}

          </div>

        )}

      </section>


      {/* INFORMATION STRIP */}

      <section className="booking-help-strip">

        <div>
          <span>💡</span>

          <div>
            <strong>
              Need another resource?
            </strong>

            <p>
              Browse available classrooms, halls,
              laboratories and sports facilities.
            </p>
          </div>
        </div>


        <Link
          to="/resources"
          className="booking-help-button"
        >
          Browse Resources →
        </Link>

      </section>

    </div>
  );
};

export default MyBookings;