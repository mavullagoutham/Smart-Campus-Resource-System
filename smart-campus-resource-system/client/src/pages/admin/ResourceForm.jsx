import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const resourceTypes = [
  "Projector",
  "Computer Lab",
  "Seminar Hall",
  "Conference Room",
  "Lab Equipment",
  "Sports Facility",
  "Study Room",
  "Event Equipment",
];

const defaultPolicy = {
  allowedRoles: ["student", "faculty"],
  timeRestrictionEnabled: false,
  startTime: "",
  endTime: "",
};

const initialForm = {
  name: "",
  type: "Projector",
  location: "",
  description: "",
  capacity: "0",
  image: "",
  status: "available",
};

const ROLE_OPTIONS = [
  { value: "student", label: "Students",      icon: "🎓", desc: "Enrolled students"      },
  { value: "faculty", label: "Faculty",       icon: "👨‍🏫", desc: "Teaching staff"          },
  { value: "admin",   label: "Admins",        icon: "🛡️", desc: "Administrators"          },
];

/* "HH:mm"  →  "HH:MM AM/PM" */
const fmt12 = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12    = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
};

const toMin = (t) => {
  const [h, m] = (t || "00:00").split(":").map(Number);
  return h * 60 + m;
};

// ─────────────────────────────────────────────────────────────────────────────

const ResourceForm = () => {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const isEditing  = Boolean(id);

  const [form,       setForm]       = useState(initialForm);
  const [policy,     setPolicy]     = useState(defaultPolicy);
  const [loading,    setLoading]    = useState(isEditing);
  const [saving,     setSaving]     = useState(false);
  const [error,      setError]      = useState("");
  const [policyError,setPolicyError]= useState("");
  const [saved,      setSaved]      = useState(false);  // success flash

  /* ── load existing resource ─────────────────────────────────────────────── */
  useEffect(() => {
    if (!isEditing) return;
    const fetchResource = async () => {
      try {
        const response = await api.get(`/resources/${id}`);
        const r = response.data;
        setForm({
          name:        r.name        || "",
          type:        r.type        || "Projector",
          location:    r.location    || "",
          description: r.description || "",
          capacity:    String(r.capacity ?? 0),
          image:       r.image       || "",
          status:      r.status      || "available",
        });
        const bp = r.bookingPolicy;
        if (bp) {
          setPolicy({
            allowedRoles:
              Array.isArray(bp.allowedRoles) && bp.allowedRoles.length > 0
                ? bp.allowedRoles
                : ["student", "faculty"],
            timeRestrictionEnabled: !!bp.timeRestrictionEnabled,
            startTime: bp.startTime || "",
            endTime:   bp.endTime   || "",
          });
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load resource.");
      } finally {
        setLoading(false);
      }
    };
    fetchResource();
  }, [id, isEditing]);

  /* ── field handlers ─────────────────────────────────────────────────────── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleToggle = (role) => {
    setPolicyError("");
    setPolicy((prev) => {
      const has = prev.allowedRoles.includes(role);
      if (has && prev.allowedRoles.length === 1) {
        setPolicyError("At least one role must be selected.");
        return prev;
      }
      return {
        ...prev,
        allowedRoles: has
          ? prev.allowedRoles.filter((r) => r !== role)
          : [...prev.allowedRoles, role],
      };
    });
  };

  const handleSelectAll = () => {
    setPolicyError("");
    setPolicy((prev) => ({ ...prev, allowedRoles: ["student", "faculty", "admin"] }));
  };

  const handleClearAll = () => {
    setPolicyError("At least one role must be selected.");
  };

  const handleTimeRestrictionToggle = (enabled) => {
    setPolicyError("");
    setPolicy((prev) => ({
      ...prev,
      timeRestrictionEnabled: enabled,
      startTime: enabled ? prev.startTime : "",
      endTime:   enabled ? prev.endTime   : "",
    }));
  };

  const handlePolicyTimeChange = (e) => {
    const { name, value } = e.target;
    setPolicyError("");
    setPolicy((prev) => ({ ...prev, [name]: value }));
  };

  /* ── submit ─────────────────────────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();          // stop all native browser validation
    setError("");
    setPolicyError("");
    setSaved(false);

    /* policy validation */
    if (policy.allowedRoles.length === 0) {
      setPolicyError("At least one role must be selected.");
      document.getElementById("policy-section")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (policy.timeRestrictionEnabled) {
      if (!policy.startTime || !policy.endTime) {
        setPolicyError("Please enter both start and end times for the time restriction.");
        return;
      }
      if (toMin(policy.endTime) <= toMin(policy.startTime)) {
        setPolicyError("End time must be later than start time.");
        return;
      }
    }

    /* basic form validation */
    if (!form.name.trim()) { setError("Resource name is required."); return; }
    if (!form.location.trim()) { setError("Location is required."); return; }

    setSaving(true);

    const payload = {
      name:        form.name.trim(),
      type:        form.type,
      location:    form.location.trim(),
      description: form.description.trim(),
      capacity:    Number(form.capacity) || 0,
      image:       form.image.trim(),
      status:      form.status,
      bookingPolicy: {
        allowedRoles:           policy.allowedRoles,
        timeRestrictionEnabled: policy.timeRestrictionEnabled,
        startTime:              policy.timeRestrictionEnabled ? policy.startTime : "",
        endTime:                policy.timeRestrictionEnabled ? policy.endTime   : "",
      },
    };

    try {
      if (isEditing) {
        await api.put(`/resources/${id}`, payload);
      } else {
        await api.post("/resources", payload);
      }
      setSaved(true);
      setTimeout(() => navigate("/admin/resources"), 900);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to ${isEditing ? "update" : "create"} resource.`
      );
    } finally {
      setSaving(false);
    }
  };

  /* ── helpers ────────────────────────────────────────────────────────────── */
  const allSelected = policy.allowedRoles.length === ROLE_OPTIONS.length;

  const policyRoleLabel = () => {
    if (policy.allowedRoles.length === 3) return "All Users";
    const map = { student: "Students", faculty: "Faculty", admin: "Admins" };
    return policy.allowedRoles.map((r) => map[r] || r).join(" + ");
  };

  if (loading) {
    return (
      <div className="rform-loading">
        <div className="rform-loading-spinner" />
        Loading resource…
      </div>
    );
  }

  /* ── render ─────────────────────────────────────────────────────────────── */
  return (
    <div className="resource-form-page">

      {/* HERO */}
      <section className="resource-form-hero">
        <div className="resource-form-hero-content">
          <div>
            <p className="resource-form-eyebrow">RESOURCE MANAGEMENT</p>
            <h1>{isEditing ? "Edit Resource" : "Add Resource"}</h1>
            <p>
              {isEditing
                ? "Update the details, availability and booking policy of this campus resource."
                : "Add a facility or piece of equipment to the campus directory."}
            </p>
          </div>
          <div className="resource-form-hero-icon">🏫</div>
        </div>
      </section>

      <main className="resource-form-content">
        <div className="resource-form-breadcrumb">
          <Link to="/admin/resources">Manage Resources</Link>
          <span>/</span>
          <strong>{isEditing ? "Edit" : "New"}</strong>
        </div>

        {/* noValidate disables all native browser HTML5 validation so only our
            custom handleSubmit validation runs */}
        <form
          className="modern-resource-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* ── RESOURCE INFO CARD ─────────────────────────── */}
          <section className="resource-form-card">
            <div className="resource-form-card-header">
              <div className="resource-form-card-icon">📝</div>
              <div>
                <p>{isEditing ? "UPDATE DETAILS" : "NEW RESOURCE"}</p>
                <h2>Resource Information</h2>
                <span>Complete the fields below and save your changes.</span>
              </div>
            </div>

            {error && (
              <div className="rform-error-banner">
                <span>⚠️</span>
                <p>{error}</p>
              </div>
            )}

            {saved && (
              <div className="rform-success-banner">
                <span>✓</span>
                <p>Resource saved successfully! Redirecting…</p>
              </div>
            )}

            <div className="resource-form-two-column">
              <label className="resource-form-field">
                Name <span className="req">*</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. CSE Seminar Hall"
                />
              </label>
              <label className="resource-form-field">
                Type <span className="req">*</span>
                <select name="type" value={form.type} onChange={handleChange}>
                  {resourceTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="resource-form-two-column">
              <label className="resource-form-field">
                Location <span className="req">*</span>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Block A, Room 101"
                />
              </label>
              <label className="resource-form-field">
                Capacity
                <input
                  name="capacity"
                  type="number"
                  min="0"
                  value={form.capacity}
                  onChange={handleChange}
                  placeholder="0 = not applicable"
                />
              </label>
            </div>

            {isEditing && (
              <label className="resource-form-field">
                Status
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="under_maintenance">Under Maintenance</option>
                </select>
              </label>
            )}

            {/* type="text" not "url" — avoids browser blocking empty field */}
            <label className="resource-form-field">
              Image URL
              <input
                name="image"
                type="text"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg  (optional)"
              />
            </label>

            <label className="resource-form-field">
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                placeholder="Brief description of this campus resource…"
              />
            </label>
          </section>

          {/* ── BOOKING POLICY CARD ────────────────────────── */}
          <section className="resource-form-card rform-policy-card" id="policy-section">

            {/* Card header */}
            <div className="rform-policy-header">
              <div className="rform-policy-header-left">
                <div className="rform-policy-icon-wrap">
                  <span>🔐</span>
                </div>
                <div>
                  <p className="rform-policy-eyebrow">BOOKING POLICY</p>
                  <h2>Booking Access &amp; Policy</h2>
                  <p className="rform-policy-subtitle">
                    Control who can book this resource and when it is available.
                  </p>
                </div>
              </div>

              {/* Live policy summary pill */}
              <div className="rform-policy-summary-pill">
                <span className="rform-policy-pill-icon">🔐</span>
                <span className="rform-policy-pill-text">{policyRoleLabel()}</span>
                {policy.timeRestrictionEnabled && policy.startTime && policy.endTime && (
                  <>
                    <span className="rform-policy-pill-sep">·</span>
                    <span className="rform-policy-pill-time">
                      {fmt12(policy.startTime)} – {fmt12(policy.endTime)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Policy validation error */}
            {policyError && (
              <div className="rform-policy-error">
                <span>⚠️</span>
                <p>{policyError}</p>
              </div>
            )}

            {/* ── SECTION 1: ALLOWED USERS ──────────────────── */}
            <div className="rform-policy-section">
              <div className="rform-policy-section-title">
                <span>👥</span>
                <div>
                  <h3>Allowed Users</h3>
                  <p>Select which roles can book this resource.</p>
                </div>
                <button
                  type="button"
                  className={`rform-select-all-btn${allSelected ? " active" : ""}`}
                  onClick={allSelected ? undefined : handleSelectAll}
                  disabled={allSelected}
                >
                  {allSelected ? "All Selected" : "Select All"}
                </button>
              </div>

              {/* Role cards */}
              <div className="rform-roles-grid">
                {ROLE_OPTIONS.map(({ value, label, icon, desc }) => {
                  const checked = policy.allowedRoles.includes(value);
                  return (
                    <button
                      key={value}
                      type="button"
                      className={`rform-role-card${checked ? " checked" : ""}`}
                      onClick={() => handleRoleToggle(value)}
                      aria-pressed={checked}
                    >
                      <div className="rform-role-card-top">
                        <span className="rform-role-icon">{icon}</span>
                        <span className={`rform-role-check${checked ? " show" : ""}`}>✓</span>
                      </div>
                      <span className="rform-role-label">{label}</span>
                      <span className="rform-role-desc">{desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live access preview */}
              <div className="rform-access-preview">
                <span className="rform-access-preview-label">Current access policy:</span>
                <span className="rform-access-preview-value">🔐 {policyRoleLabel()}</span>
              </div>
            </div>

            {/* ── SECTION 2: TIME RESTRICTION ───────────────── */}
            <div className="rform-policy-section rform-policy-section-border">
              <div className="rform-policy-section-title">
                <span>🕐</span>
                <div>
                  <h3>Booking Time Restrictions</h3>
                  <p>Restrict bookings to specific hours of the day.</p>
                </div>
              </div>

              {/* Toggle cards */}
              <div className="rform-time-toggle-grid">
                <button
                  type="button"
                  className={`rform-time-option${!policy.timeRestrictionEnabled ? " selected" : ""}`}
                  onClick={() => handleTimeRestrictionToggle(false)}
                >
                  <div className="rform-time-option-radio">
                    {!policy.timeRestrictionEnabled && <span />}
                  </div>
                  <div className="rform-time-option-body">
                    <span className="rform-time-option-icon">🌐</span>
                    <div>
                      <strong>No time restriction</strong>
                      <small>Users can book at any time of day.</small>
                    </div>
                  </div>
                  {!policy.timeRestrictionEnabled && (
                    <span className="rform-time-active-badge">Active</span>
                  )}
                </button>

                <button
                  type="button"
                  className={`rform-time-option${policy.timeRestrictionEnabled ? " selected" : ""}`}
                  onClick={() => handleTimeRestrictionToggle(true)}
                >
                  <div className="rform-time-option-radio">
                    {policy.timeRestrictionEnabled && <span />}
                  </div>
                  <div className="rform-time-option-body">
                    <span className="rform-time-option-icon">⏰</span>
                    <div>
                      <strong>Restrict booking hours</strong>
                      <small>Set a window when this resource may be booked.</small>
                    </div>
                  </div>
                  {policy.timeRestrictionEnabled && (
                    <span className="rform-time-active-badge">Active</span>
                  )}
                </button>
              </div>

              {/* Time inputs — shown only when restriction is enabled */}
              {policy.timeRestrictionEnabled && (
                <div className="rform-time-inputs-box">
                  <p className="rform-time-inputs-label">
                    Set the allowed booking window for this resource:
                  </p>

                  <div className="rform-time-inputs-row">
                    <div className="rform-time-input-group">
                      <label>
                        <span className="rform-time-input-icon">▶</span>
                        Start Time
                      </label>
                      <input
                        type="time"
                        name="startTime"
                        value={policy.startTime}
                        onChange={handlePolicyTimeChange}
                        className="rform-time-input"
                      />
                    </div>

                    <div className="rform-time-arrow">→</div>

                    <div className="rform-time-input-group">
                      <label>
                        <span className="rform-time-input-icon">■</span>
                        End Time
                      </label>
                      <input
                        type="time"
                        name="endTime"
                        value={policy.endTime}
                        onChange={handlePolicyTimeChange}
                        className="rform-time-input"
                      />
                    </div>
                  </div>

                  {/* Live time preview */}
                  {policy.startTime && policy.endTime && (
                    toMin(policy.endTime) > toMin(policy.startTime) ? (
                      <div className="rform-time-preview valid">
                        <span>✓</span>
                        <p>
                          Bookings allowed from{" "}
                          <strong>{fmt12(policy.startTime)}</strong>
                          {" "}to{" "}
                          <strong>{fmt12(policy.endTime)}</strong>
                          {" "}
                          <span className="rform-duration-tag">
                            ({Math.round((toMin(policy.endTime) - toMin(policy.startTime)) / 60 * 10) / 10}h window)
                          </span>
                        </p>
                      </div>
                    ) : (
                      <div className="rform-time-preview invalid">
                        <span>⚠</span>
                        <p>End time must be later than start time.</p>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

          </section>

          {/* ── FORM ACTIONS ───────────────────────────────── */}
          <div className="resource-form-actions">
            <Link className="resource-form-cancel-button" to="/admin/resources">
              Cancel
            </Link>
            <button
              className="resource-form-submit-button"
              type="submit"
              disabled={saving}
            >
              {saving ? (
                <><span className="rform-btn-spinner" /> Saving…</>
              ) : saved ? (
                <>✓ Saved!</>
              ) : isEditing ? (
                <>💾 Save Changes</>
              ) : (
                <>✚ Create Resource</>
              )}
            </button>
          </div>

        </form>
      </main>
    </div>
  );
};

export default ResourceForm;
