import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useAuth } from "../context/AuthContext";

// ── Policy helpers (shared logic, mirrors the backend defaults) ────────────

/** Effective allowed roles — falls back to [student, faculty] for legacy docs */
const getEffectivePolicy = (resource) => {
  const raw = resource?.bookingPolicy;
  const allowedRoles =
    raw && Array.isArray(raw.allowedRoles) && raw.allowedRoles.length > 0
      ? raw.allowedRoles
      : ["student", "faculty"];

  return {
    allowedRoles,
    timeRestrictionEnabled: raw?.timeRestrictionEnabled ?? false,
    startTime: raw?.startTime ?? "",
    endTime:   raw?.endTime   ?? "",
  };
};

/** Human-readable roles label, e.g. "Students & Faculty" */
const formatRolesLabel = (roles) => {
  const map = { student: "Students", faculty: "Faculty", admin: "Admins" };
  if (roles.length === 3) return "All Users";
  return roles.map((r) => map[r] || r).join(" & ");
};

/** "HH:mm" → "HH:MM AM/PM" */
const fmt12 = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
};

/** Returns a short restriction message for a role, e.g. "faculty members" */
const roleRestrictionText = (allowedRoles) => {
  const map = { student: "students", faculty: "faculty members", admin: "administrators" };
  return allowedRoles.map((r) => map[r] || r).join(" and ");
};

// ────────────────────────────────────────────────────────────────────────────

const ResourceDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [resource, setResource] = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");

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

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="page">
        <ErrorMessage message={error} />
        <Link to="/resources" className="details-back-link">← Back to Resources</Link>
      </div>
    );
  }

  if (!resource) return null;

  // ── Derived state ──────────────────────────────────────────────────────────
  const isBookable = resource.status === "available";
  const policy     = getEffectivePolicy(resource);

  // Is the current user's role allowed by this resource's policy?
  const userRoleAllowed = user ? policy.allowedRoles.includes(user.role) : false;

  const fallbackIcon =
    resource.type === "Sports Facility" ? "🏀"
    : resource.type === "Projector"     ? "🎥"
    : resource.type === "Computer Lab"  ? "💻"
    : resource.type === "Lab Equipment" ? "🔬"
    : "🏫";

  // ── Booking-action panel ───────────────────────────────────────────────────
  const renderBookingAction = () => {
    // Not logged in
    if (!user) {
      return (
        <Link to="/login" className="btn btn-primary details-book-btn">
          🔐 Login to Book
        </Link>
      );
    }

    // Resource under maintenance — trumps everything else
    if (!isBookable) {
      return (
        <span className="details-maintenance-message">🔧 Under Maintenance</span>
      );
    }

    // Role not allowed
    if (!userRoleAllowed) {
      return (
        <div className="details-policy-restricted">
          <div className="details-restricted-icon">🔒</div>
          <div>
            <strong>Booking Restricted</strong>
            <p>
              This resource is available only to{" "}
              {roleRestrictionText(policy.allowedRoles)}.
            </p>
          </div>
        </div>
      );
    }

    // All clear — show the book button
    return (
      <Link
        to={`/book/${resource._id}`}
        className="btn btn-primary details-book-btn"
      >
        📅 Book This Resource
      </Link>
    );
  };

  return (
    <div className="page resource-details-page">

      {/* Breadcrumb */}
      <div className="details-breadcrumb">
        <Link to="/resources">Resources</Link>
        <span>›</span>
        <span>{resource.name}</span>
      </div>

      {/* Main Details Card — unchanged structure */}
      <div className="resource-details-card">

        {/* Image Section */}
        <div className="resource-details-image">
          {resource.image ? (
            <img
              src={resource.image}
              alt={resource.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fb = e.currentTarget.parentElement.querySelector(".resource-details-fallback");
                if (fb) fb.style.display = "flex";
              }}
            />
          ) : null}

          <div
            className="resource-details-fallback"
            style={{ display: resource.image ? "none" : "flex" }}
          >
            {fallbackIcon}
          </div>

          <div className="resource-details-status">
            <StatusBadge status={resource.status} />
          </div>
        </div>

        {/* Information Section */}
        <div className="resource-details-content">
          <div className="resource-details-label">{resource.type}</div>
          <h1>{resource.name}</h1>

          <p className="resource-details-description">
            {resource.description ||
              "This campus resource is available for authorized students and faculty."}
          </p>

          {/* Information Grid — unchanged */}
          <div className="resource-info-grid">
            <div className="resource-info-item">
              <div className="resource-info-icon">📍</div>
              <div>
                <span>Location</span>
                <strong>{resource.location}</strong>
              </div>
            </div>

            <div className="resource-info-item">
              <div className="resource-info-icon">👥</div>
              <div>
                <span>Capacity</span>
                <strong>
                  {resource.capacity > 0
                    ? `${resource.capacity} people`
                    : "Not specified"}
                </strong>
              </div>
            </div>

            <div className="resource-info-item">
              <div className="resource-info-icon">🏷️</div>
              <div>
                <span>Resource Type</span>
                <strong>{resource.type}</strong>
              </div>
            </div>

            <div className="resource-info-item">
              <div className="resource-info-icon">✓</div>
              <div>
                <span>Current Status</span>
                <strong>
                  {resource.status === "available"
                    ? "Available for booking"
                    : "Under maintenance"}
                </strong>
              </div>
            </div>
          </div>

          {/* ── BOOKING POLICY CARD (new) ────────────────── */}
          <div className="details-policy-card">
            <div className="details-policy-header">
              <span className="details-policy-heading-icon">🔐</span>
              <div>
                <p className="details-policy-eyebrow">BOOKING POLICY</p>
                <h3>Access &amp; Availability</h3>
              </div>
            </div>

            <div className="details-policy-grid">
              {/* Allowed users */}
              <div className="details-policy-item">
                <div className="details-policy-item-icon">👤</div>
                <div>
                  <span>Allowed Users</span>
                  <strong>{formatRolesLabel(policy.allowedRoles)}</strong>
                </div>
              </div>

              {/* Booking hours */}
              <div className="details-policy-item">
                <div className="details-policy-item-icon">🕐</div>
                <div>
                  <span>Booking Hours</span>
                  <strong>
                    {policy.timeRestrictionEnabled && policy.startTime && policy.endTime
                      ? `${fmt12(policy.startTime)} – ${fmt12(policy.endTime)}`
                      : "No time restriction"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Contextual note for logged-in users */}
            {user && !userRoleAllowed && (
              <div className="details-policy-note restricted">
                <span>🔒</span>
                <p>
                  Your role (<strong>{user.role}</strong>) does not have permission
                  to book this resource.
                </p>
              </div>
            )}
            {user && userRoleAllowed && isBookable && (
              <div className="details-policy-note allowed">
                <span>✓</span>
                <p>Your role has permission to book this resource.</p>
              </div>
            )}
          </div>

          {/* Booking Action Panel */}
          <div className="resource-booking-panel">
            <div>
              <h3>
                {!isBookable
                  ? "Resource temporarily unavailable"
                  : userRoleAllowed || !user
                  ? "Ready to use this resource?"
                  : "Booking not available for your role"}
              </h3>
              <p>
                {!isBookable
                  ? "This resource cannot be booked while it is under maintenance."
                  : userRoleAllowed || !user
                  ? "Select a date and time to submit your booking request."
                  : `This resource is restricted to ${roleRestrictionText(policy.allowedRoles)}.`}
              </p>
            </div>

            <div className="resource-booking-actions">
              {renderBookingAction()}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="details-bottom-navigation">
        <Link to="/resources" className="details-back-link">
          ← Back to All Resources
        </Link>
        {user && (
          <Link to="/my-bookings" className="details-my-bookings-link">
            View My Bookings →
          </Link>
        )}
      </div>
    </div>
  );
};

export default ResourceDetails;
