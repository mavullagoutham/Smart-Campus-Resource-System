import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const BookingCard = ({ booking, onCancel }) => {

  const canCancel = ["pending", "approved"].includes(
    booking.status
  );

  const resource = booking.resource;

  return (
    <article className="modern-booking-card">

      {/* TOP */}

      <div className="modern-booking-card-top">

        <div className="modern-booking-resource-icon">
          {resource?.type === "Sports Facility"
            ? "🏀"
            : resource?.type === "Projector"
            ? "🎥"
            : resource?.type === "Computer Lab"
            ? "💻"
            : "🏫"}
        </div>


        <StatusBadge status={booking.status} />

      </div>


      {/* RESOURCE */}

      <div className="modern-booking-resource">

        <p className="modern-booking-type">
          {resource?.type || "Campus Resource"}
        </p>

        <h3>
          {resource?.name || "Resource removed"}
        </h3>

        {resource?.location && (
          <p className="modern-booking-location">
            📍 {resource.location}
          </p>
        )}

      </div>


      {/* DATE / TIME */}

      <div className="modern-booking-details">

        <div className="modern-booking-detail">

          <span className="booking-detail-icon blue">
            📅
          </span>

          <div>
            <small>Date</small>
            <strong>{booking.date}</strong>
          </div>

        </div>


        <div className="modern-booking-detail">

          <span className="booking-detail-icon purple">
            🕐
          </span>

          <div>
            <small>Time</small>

            <strong>
              {booking.startTime} – {booking.endTime}
            </strong>

          </div>

        </div>

      </div>


      {/* PURPOSE */}

      <div className="modern-booking-purpose">

        <span>
          📝
        </span>

        <div>

          <small>
            Purpose
          </small>

          <p>
            {booking.purpose}
          </p>

        </div>

      </div>


      {/* ACTIONS */}

      <div className="modern-booking-actions">

        {resource?._id && (
          <Link
            to={`/resources/${resource._id}`}
            className="booking-view-resource"
          >
            View Resource
          </Link>
        )}


        {onCancel && canCancel && (
          <button
            className="booking-cancel-button"
            onClick={() => onCancel(booking._id)}
          >
            Cancel Booking
          </button>
        )}

      </div>

    </article>
  );
};

export default BookingCard;