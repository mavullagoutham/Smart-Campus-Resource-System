import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import BookingForm from "../components/BookingForm";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";

// ── Policy helpers (same logic as ResourceDetails) ─────────────────────────
const getEffectivePolicy = (resource) => {
  const raw = resource?.bookingPolicy;
  return {
    allowedRoles:
      raw && Array.isArray(raw.allowedRoles) && raw.allowedRoles.length > 0
        ? raw.allowedRoles
        : ["student", "faculty"],
    timeRestrictionEnabled: raw?.timeRestrictionEnabled ?? false,
    startTime: raw?.startTime ?? "",
    endTime:   raw?.endTime   ?? "",
  };
};

const roleRestrictionText = (allowedRoles) => {
  const map = { student: "students", faculty: "faculty members", admin: "administrators" };
  return allowedRoles.map((r) => map[r] || r).join(" and ");
};

// ────────────────────────────────────────────────────────────────────────────

const BookResource = () => {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { user }   = useAuth();

  const [resource,   setResource]   = useState(null);
  const [error,      setError]      = useState("");
  const [success,    setSuccess]    = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const res = await api.get(`/resources/${id}`);
        setResource(res.data);
      } catch {
        setError("Resource not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchResource();
  }, [id]);

  const handleSubmit = async (formData) => {
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      await api.post("/bookings", { ...formData, resource: id });
      setSuccess(
        "Booking request submitted successfully! It is now pending admin approval."
      );
      setTimeout(() => navigate("/my-bookings"), 1800);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Booking failed. Please check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error && !resource) {
    return (
      <div className="page booking-error-page">
        <ErrorMessage message={error} />
        <Link to="/resources" className="booking-back-link">← Back to Resources</Link>
      </div>
    );
  }

  if (!resource) return null;

  const isAvailable  = resource.status === "available";
  const policy       = getEffectivePolicy(resource);
  const roleAllowed  = user ? policy.allowedRoles.includes(user.role) : true;

  const fallbackIcon =
    resource.type === "Sports Facility" ? "🏀"
    : resource.type === "Projector"     ? "🎥"
    : resource.type === "Computer Lab"  ? "💻"
    : resource.type === "Lab Equipment" ? "🔬"
    : "🏫";

  return (
    <div className="page booking-page">

      {/* Breadcrumb */}
      <div className="booking-breadcrumb">
        <Link to="/resources">Resources</Link>
        <span>›</span>
        <Link to={`/resources/${resource._id}`}>{resource.name}</Link>
        <span>›</span>
        <span>Book Resource</span>
      </div>

      {/* Page Heading */}
      <div className="booking-page-heading">
        <div>
          <div className="booking-eyebrow">RESOURCE BOOKING</div>
          <h1>Book Campus Resource</h1>
          <p>Submit a booking request for your selected campus facility.</p>
        </div>
      </div>

      <ErrorMessage message={error} />

      {success && (
        <div className="booking-success-message">
          <div className="booking-success-icon">✓</div>
          <div>
            <strong>Booking Request Submitted</strong>
            <p>{success}</p>
          </div>
        </div>
      )}

      {/* Resource Summary Card */}
      <div className="booking-resource-card">
        <div className="booking-resource-image">
          {resource.image ? (
            <img
              src={resource.image}
              alt={resource.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fb = e.currentTarget.parentElement.querySelector(".booking-resource-fallback");
                if (fb) fb.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="booking-resource-fallback"
            style={{ display: resource.image ? "none" : "flex" }}
          >
            {fallbackIcon}
          </div>
        </div>

        <div className="booking-resource-info">
          <div className="booking-resource-top">
            <div>
              <div className="booking-resource-type">{resource.type}</div>
              <h2>{resource.name}</h2>
            </div>
            <StatusBadge status={resource.status} />
          </div>

          <div className="booking-resource-meta">
            <div>
              <span>📍</span>
              <div>
                <small>Location</small>
                <strong>{resource.location}</strong>
              </div>
            </div>
            <div>
              <span>👥</span>
              <div>
                <small>Capacity</small>
                <strong>
                  {resource.capacity > 0 ? `${resource.capacity} people` : "Not specified"}
                </strong>
              </div>
            </div>
          </div>

          <p className="booking-resource-description">
            {resource.description || "Campus resource available for authorized bookings."}
          </p>

          <Link to={`/resources/${resource._id}`} className="booking-resource-details-link">
            View Resource Details →
          </Link>
        </div>
      </div>

      {/* ── ROLE RESTRICTION BANNER ───────────────────────────────────────── */}
      {isAvailable && !roleAllowed && (
        <div className="booking-policy-blocked">
          <div className="booking-policy-blocked-icon">🔒</div>
          <div>
            <strong>Booking Restricted</strong>
            <p>
              This resource is available only to{" "}
              {roleRestrictionText(policy.allowedRoles)}.
              Your current role (<strong>{user?.role}</strong>) does not have
              permission to book this resource.
            </p>
          </div>
          <Link to="/resources" className="btn btn-secondary booking-back-resources-btn">
            Browse Other Resources
          </Link>
        </div>
      )}

      {/* ── BOOKING AREA ─────────────────────────────────────────────────── */}
      {isAvailable && roleAllowed ? (
        <div className="booking-layout">

          {/* Form — passes policy so BookingForm can show the time hint */}
          <div className="booking-form-card">
            <div className="booking-card-heading">
              <div className="booking-heading-icon">📅</div>
              <div>
                <h2>Booking Information</h2>
                <p>Choose your preferred date, time and purpose.</p>
              </div>
            </div>
            <BookingForm
              onSubmit={handleSubmit}
              submitting={submitting}
              policy={policy}
            />
          </div>

          {/* Guidelines sidebar */}
          <aside className="booking-side-card">
            <div className="booking-side-icon">💡</div>
            <h3>Booking Guidelines</h3>

            <div className="booking-guideline">
              <span>1</span>
              <p>Select a date and time when the resource is required.</p>
            </div>
            <div className="booking-guideline">
              <span>2</span>
              <p>Make sure your selected time does not overlap with another booking.</p>
            </div>
            <div className="booking-guideline">
              <span>3</span>
              <p>Provide a clear purpose for using the campus resource.</p>
            </div>
            <div className="booking-guideline">
              <span>4</span>
              <p>Your request will remain pending until an administrator approves it.</p>
            </div>

            {/* Time restriction reminder in sidebar */}
            {policy.timeRestrictionEnabled && policy.startTime && policy.endTime && (
              <div className="booking-policy-sidebar-note">
                <span>🕐</span>
                <div>
                  <strong>Allowed booking hours</strong>
                  <p>{policy.startTime} – {policy.endTime}</p>
                </div>
              </div>
            )}

            <div className="booking-note">
              <strong>Important</strong>
              <p>
                Submitting a request does not guarantee approval.
                Check My Bookings for the latest status.
              </p>
            </div>
          </aside>
        </div>
      ) : !isAvailable ? (
        <div className="booking-unavailable-card">
          <div className="booking-unavailable-icon">🔧</div>
          <div>
            <h2>Resource Currently Unavailable</h2>
            <p>
              This resource is currently under maintenance and cannot be booked.
            </p>
            <Link to="/resources" className="btn btn-primary">
              ← Browse Other Resources
            </Link>
          </div>
        </div>
      ) : null}

      {/* Bottom Navigation */}
      <div className="booking-bottom-navigation">
        <Link to={`/resources/${resource._id}`} className="booking-back-link">
          ← Back to Resource Details
        </Link>
        <Link to="/my-bookings" className="booking-my-bookings-link">
          View My Bookings →
        </Link>
      </div>
    </div>
  );
};

export default BookResource;
