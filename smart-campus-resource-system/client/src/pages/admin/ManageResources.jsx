import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import Modal from "../../components/Modal";

// ── Policy badge helpers ───────────────────────────────────────────────────
const getPolicyBadgeText = (resource) => {
  const raw = resource?.bookingPolicy;
  const roles =
    raw && Array.isArray(raw.allowedRoles) && raw.allowedRoles.length > 0
      ? raw.allowedRoles
      : ["student", "faculty"];

  const labelMap = { student: "Students", faculty: "Faculty", admin: "Admins" };

  let roleText;
  if (roles.length === 3)                              roleText = "All Users";
  else if (roles.length === 1)                         roleText = `${labelMap[roles[0]]} Only`;
  else roleText = roles.map((r) => labelMap[r] || r).join(" + ");

  return roleText;
};

const getPolicyTimeText = (resource) => {
  const raw = resource?.bookingPolicy;
  if (!raw?.timeRestrictionEnabled || !raw.startTime || !raw.endTime) return null;
  const fmt = (t) => {
    const [h, m] = t.split(":").map(Number);
    const suf = h >= 12 ? "PM" : "AM";
    return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suf}`;
  };
  return `${fmt(raw.startTime)} – ${fmt(raw.endTime)}`;
};

const ManageResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchResources = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/resources");
      setResources(res.data);
    } catch (err) {
      setError("Failed to load resources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleDelete = async () => {
    if (!confirmDeleteId) return;

    setDeleting(true);

    try {
      await api.delete(`/resources/${confirmDeleteId}`);

      setConfirmDeleteId(null);
      await fetchResources();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Delete failed. This resource may be linked to existing bookings."
      );
      setConfirmDeleteId(null);
    } finally {
      setDeleting(false);
    }
  };

  const resourceTypes = useMemo(() => {
    return [...new Set(resources.map((resource) => resource.type))].sort();
  }, [resources]);

  const filteredResources = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesSearch =
        !searchText ||
        resource.name?.toLowerCase().includes(searchText) ||
        resource.type?.toLowerCase().includes(searchText) ||
        resource.location?.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" || resource.status === statusFilter;

      const matchesType =
        typeFilter === "all" || resource.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [resources, search, statusFilter, typeFilter]);

  const totalResources = resources.length;

  const availableResources = resources.filter(
    (resource) => resource.status === "available"
  ).length;

  const maintenanceResources = resources.filter(
    (resource) => resource.status === "under_maintenance"
  ).length;

  const getResourceIcon = (type) => {
    const icons = {
      "Projector": "📽️",
      "Computer Lab": "💻",
      "Seminar Hall": "🏫",
      "Conference Room": "🏢",
      "Lab Equipment": "🧪",
      "Sports Facility": "🏀",
      "Study Room": "📚",
      "Event Equipment": "🎤",
    };

    return icons[type] || "🏛️";
  };

  if (loading) {
    return (
      <div className="admin-resource-loading">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="admin-resource-page">
      {/* HERO */}
      <section className="admin-resource-hero">
        <div className="admin-resource-hero-content">
          <div>
            <p className="admin-resource-eyebrow">
              SMART CAMPUS • RESOURCE ADMINISTRATION
            </p>

            <h1>Manage Campus Resources</h1>

            <p>
              Add, update and maintain the facilities and equipment available
              across the campus.
            </p>
          </div>

          <div className="admin-resource-hero-icon">🏫</div>
        </div>
      </section>

      <main className="admin-resource-content">
        {/* HEADER */}
        <div className="admin-resource-heading">
          <div>
            <p className="admin-section-eyebrow">RESOURCE MANAGEMENT</p>
            <h2>Campus Resources</h2>
            <p>
              Manage facilities, equipment and shared campus spaces from one
              place.
            </p>
          </div>

          <Link
            to="/admin/resources/new"
            className="admin-resource-add-button"
          >
            <span>＋</span>
            Add Resource
          </Link>
        </div>

        <ErrorMessage message={error} />

        {/* STATISTICS */}
        <div className="admin-resource-stats">
          <div className="admin-resource-stat-card blue">
            <div className="admin-resource-stat-icon">🏛️</div>
            <div>
              <span>Total Resources</span>
              <strong>{totalResources}</strong>
            </div>
          </div>

          <div className="admin-resource-stat-card green">
            <div className="admin-resource-stat-icon">✓</div>
            <div>
              <span>Available</span>
              <strong>{availableResources}</strong>
            </div>
          </div>

          <div className="admin-resource-stat-card orange">
            <div className="admin-resource-stat-icon">🔧</div>
            <div>
              <span>Under Maintenance</span>
              <strong>{maintenanceResources}</strong>
            </div>
          </div>
        </div>

        {/* SEARCH / FILTER */}
        <section className="admin-resource-filter-card">
          <div className="admin-resource-filter-header">
            <div>
              <h3>Find a Resource</h3>
              <p>Search or filter campus facilities quickly.</p>
            </div>

            <span className="admin-resource-filter-icon">🔎</span>
          </div>

          <div className="admin-resource-filter-row">
            <div className="admin-resource-search">
              <span>🔍</span>

              <input
                type="text"
                placeholder="Search by name, type or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Types</option>

              {resourceTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="under_maintenance">Under Maintenance</option>
            </select>
          </div>
        </section>

        {/* RESOURCE LIST */}
        <section className="admin-resource-list-section">
          <div className="admin-resource-list-heading">
            <div>
              <p>RESOURCE DIRECTORY</p>
              <h2>
                {filteredResources.length}{" "}
                {filteredResources.length === 1 ? "Resource" : "Resources"}
              </h2>
            </div>

            {(search || statusFilter !== "all" || typeFilter !== "all") && (
              <button
                className="admin-resource-clear-button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                  setTypeFilter("all");
                }}
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredResources.length === 0 ? (
            <div className="admin-resource-empty">
              <div className="admin-resource-empty-icon">🔎</div>

              <h3>No resources found</h3>

              <p>
                Try changing your search text or filters, or add a new campus
                resource.
              </p>

              <Link
                to="/admin/resources/new"
                className="admin-resource-empty-button"
              >
                Add New Resource
              </Link>
            </div>
          ) : (
            <div className="admin-resource-grid">
              {filteredResources.map((resource) => {
                const isMaintenance =
                  resource.status === "under_maintenance";

                return (
                  <article
                    className="admin-resource-card"
                    key={resource._id}
                  >
                    {/* IMAGE */}
                      <div className="admin-resource-image">
                        {resource.image ? (
                          <img
                            src={resource.image}
                            alt={resource.name}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                              e.currentTarget.nextElementSibling.style.display = "flex";
                            }}
                          />
                        ) : null}

                        <div
                          className="admin-resource-fallback"
                          style={{ display: resource.image ? "none" : "flex" }}
                        >
                          {resource.type === "Sports Facility"
                            ? "🏀"
                            : resource.type === "Projector"
                            ? "🎥"
                            : resource.type === "Computer Lab"
                            ? "💻"
                            : "🏫"}
                        </div>

                        <div className="admin-resource-status">
                          <StatusBadge status={resource.status} />
                        </div>
                      </div>

                    {/* CONTENT */}
                    <div className="admin-resource-card-content">
                      <div className="admin-resource-card-top">
                        <div>
                          <p className="admin-resource-type">
                            {resource.type}
                          </p>

                          <h3>{resource.name}</h3>
                        </div>
                      </div>

                      <div className="admin-resource-meta">
                        <div>
                          <span>📍</span>
                          <p>{resource.location}</p>
                        </div>

                        {resource.capacity > 0 && (
                          <div>
                            <span>👥</span>
                            <p>Capacity: {resource.capacity}</p>
                          </div>
                        )}
                      </div>

                      {resource.description && (
                        <p className="admin-resource-description">
                          {resource.description}
                        </p>
                      )}

                      {isMaintenance && (
                        <div className="admin-resource-maintenance-note">
                          <span>🔧</span>
                          <p>This resource is currently under maintenance.</p>
                        </div>
                      )}

                      {/* ── POLICY BADGES ──────────────────── */}
                      <div className="admin-resource-policy-badges">
                        <span className="policy-badge-role">
                          🔐 {getPolicyBadgeText(resource)}
                        </span>
                        {getPolicyTimeText(resource) && (
                          <span className="policy-badge-time">
                            🕐 {getPolicyTimeText(resource)}
                          </span>
                        )}
                      </div>

                      <div className="admin-resource-actions">
                        <Link
                          to={`/resources/${resource._id}`}
                          className="admin-view-details-btn"
                        >
                          👁️ View Details
                        </Link>

                        <div className="admin-action-row">
                          <Link
                            to={`/admin/resources/${resource._id}/edit`}
                            className="admin-edit-btn"
                          >
                            ✏️ Edit
                          </Link>

                          <button
                            className="admin-delete-btn"
                            onClick={() => setConfirmDeleteId(resource._id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* DELETE MODAL */}
      {confirmDeleteId && (
        <Modal
          title="Delete Resource"
          onClose={() => setConfirmDeleteId(null)}
        >
          <div className="admin-delete-modal-content">
            <div className="admin-delete-icon">⚠️</div>

            <h3>Are you sure?</h3>

            <p>
              This resource will be permanently removed from the campus
              resource directory.
            </p>

            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmDeleteId(null)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Resource"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ManageResources;