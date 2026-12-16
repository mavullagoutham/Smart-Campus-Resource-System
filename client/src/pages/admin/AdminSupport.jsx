import { useCallback, useEffect, useState } from "react";
import api from "../../services/api";

const STATUSES = ["open", "in-progress", "resolved", "closed"];

const formatDate = (date) => {
  if (!date) return "Date unavailable";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? "Date unavailable" : parsed.toLocaleString();
};

/* status → visual config */
const STATUS_CONFIG = {
  open:        { label: "Open",        color: "#f59e0b", bg: "#fffbeb", border: "#fde68a", dot: "#f59e0b" },
  "in-progress":{ label: "In Progress", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", dot: "#3b82f6" },
  resolved:    { label: "Resolved",    color: "#059669", bg: "#ecfdf5", border: "#a7f3d0", dot: "#10b981" },
  closed:      { label: "Closed",      color: "#64748b", bg: "#f1f5f9", border: "#cbd5e1", dot: "#94a3b8" },
};

/* category → icon */
const CATEGORY_ICONS = {
  Technical:   "💻",
  Booking:     "📅",
  Maintenance: "🔧",
  Access:      "🔐",
  Other:       "📋",
};

const AdminSupport = () => {
  const [tickets,  setTickets]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [filter,   setFilter]   = useState("all");
  const [savingId, setSavingId] = useState("");
  const [notice,   setNotice]   = useState("");
  const [drafts,   setDrafts]   = useState({});
  const [expanded, setExpanded] = useState({});   // tracks which tickets have editor open

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/support");
      const data = response.data;
      if (!Array.isArray(data.tickets)) throw new Error("Unexpected response from the support API.");
      setTickets(data.tickets);
      setDrafts((prev) => {
        const next = { ...prev };
        data.tickets.forEach((t) => {
          if (!next[t._id]) {
            next[t._id] = { status: t.status, adminResponse: t.adminResponse || "" };
          }
        });
        return next;
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Unable to load support requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTickets(); }, [loadTickets]);

  const updateDraft = (id, field, value) =>
    setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));

  const saveTicket = async (ticket) => {
    const draft = drafts[ticket._id];
    if (!draft) return;
    setSavingId(ticket._id);
    setNotice("");
    setError("");
    try {
      const response = await api.patch(`/support/${ticket._id}`, {
        status: draft.status,
        adminResponse: draft.adminResponse,
      });
      const updated = response.data.ticket;
      setTickets((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      setDrafts((prev) => ({
        ...prev,
        [updated._id]: { status: updated.status, adminResponse: updated.adminResponse || "" },
      }));
      setNotice(`Ticket updated successfully.`);
      setTimeout(() => setNotice(""), 3500);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update this support request.");
    } finally {
      setSavingId("");
    }
  };

  const toggleExpanded = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const visibleTickets =
    filter === "all" ? tickets : tickets.filter((t) => t.status === filter);

  const countByStatus = (s) => tickets.filter((t) => t.status === s).length;

  /* ── STAT CARDS CONFIG ─────────────────────────────────────────────────── */
  const stats = [
    { label: "Total Requests", value: tickets.length,              icon: "📋", accent: "#2563eb", bg: "#eff6ff", iconBg: "#dbeafe" },
    { label: "Open",           value: countByStatus("open"),       icon: "📬", accent: "#f59e0b", bg: "#fffbeb", iconBg: "#fde68a" },
    { label: "In Progress",    value: countByStatus("in-progress"),icon: "⚙️",  accent: "#3b82f6", bg: "#eff6ff", iconBg: "#bfdbfe" },
    { label: "Resolved",       value: countByStatus("resolved"),   icon: "✅", accent: "#10b981", bg: "#ecfdf5", iconBg: "#a7f3d0" },
  ];

  /* ── RENDER ────────────────────────────────────────────────────────────── */
  return (
    <div className="supp-page admin-resource-page">

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="admin-resource-hero">
        <div className="admin-resource-hero-content">
          <div>
            <p className="admin-resource-eyebrow">SMART CAMPUS · SUPPORT MANAGEMENT</p>
            <h1>Support Requests</h1>
            <p>
              Review user issues, respond to requests and track their resolution progress.
            </p>
          </div>
          <div className="admin-resource-hero-icon" aria-hidden="true">💬</div>
          <div className="supp-hero-right">
            <button
              type="button"
              className={`supp-refresh-btn${loading ? " loading" : ""}`}
              onClick={loadTickets}
              disabled={loading}
            >
              {loading ? (
                <><span className="supp-btn-spinner" /> Loading…</>
              ) : (
                <><span>↻</span> Refresh</>
              )}
            </button>
          </div>
        </div>
      </section>

      <div className="admin-resource-heading">
        <div>
          <p className="admin-section-eyebrow">SUPPORT MANAGEMENT</p>
          <h2>Support Overview</h2>
          <p>Respond to users and track support request progress.</p>
        </div>
      </div>

      {/* ── ALERTS ─────────────────────────────────────────── */}
      {error && (
        <div className="supp-alert supp-alert-error" role="alert">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}
      {notice && (
        <div className="supp-alert supp-alert-success" role="status">
          <span>✓</span>
          <p>{notice}</p>
        </div>
      )}

      {/* ── STAT CARDS ─────────────────────────────────────── */}
      <div className="supp-stats">
        {stats.map(({ label, value, icon, accent, bg, iconBg }) => (
          <div
            key={label}
            className="supp-stat-card"
            style={{ borderTopColor: accent, background: bg }}
          >
            <div className="supp-stat-icon" style={{ background: iconBg }}>
              {icon}
            </div>
            <div className="supp-stat-body">
              <span>{label}</span>
              <strong style={{ color: accent }}>{value}</strong>
            </div>
            <div className="supp-stat-decoration" style={{ background: accent }} />
          </div>
        ))}
      </div>

      {/* ── FILTER BAR ─────────────────────────────────────── */}
      <section className="supp-filter-card">
        <div className="supp-filter-left">
          <span className="supp-filter-icon">🔎</span>
          <div>
            <h3>Filter Requests</h3>
            <p>Narrow the list by ticket status.</p>
          </div>
        </div>
        <div className="supp-filter-controls">
          <div className="supp-filter-status-group">
            {["all", ...STATUSES].map((s) => {
              const cfg = STATUS_CONFIG[s];
              return (
                <button
                  key={s}
                  type="button"
                  className={`supp-filter-btn${filter === s ? " active" : ""}`}
                  style={filter === s && cfg
                    ? { background: cfg.bg, borderColor: cfg.border, color: cfg.color }
                    : {}}
                  onClick={() => setFilter(s)}
                >
                  {cfg && <span className="supp-filter-dot" style={{ background: cfg.dot }} />}
                  {s === "all" ? "All Requests" : cfg?.label || s}
                  <span className="supp-filter-count">
                    {s === "all" ? tickets.length : countByStatus(s)}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="supp-filter-showing">
            Showing <strong>{visibleTickets.length}</strong> of <strong>{tickets.length}</strong>
          </span>
        </div>
      </section>

      {/* ── TICKET LIST ────────────────────────────────────── */}
      {loading ? (
        <div className="supp-empty">
          <div className="supp-empty-spinner" />
          <p>Loading support requests…</p>
        </div>
      ) : visibleTickets.length === 0 ? (
        <div className="supp-empty">
          <div className="supp-empty-icon">💬</div>
          <h2>No support requests found</h2>
          <p>
            {filter === "all"
              ? "Submitted support requests will appear here."
              : "There are no requests with this status."}
          </p>
        </div>
      ) : (
        <>
          <div className="supp-list-heading">
            <div>
              <p className="supp-list-eyebrow">SUPPORT TICKETS</p>
              <h2>{visibleTickets.length} {visibleTickets.length === 1 ? "Request" : "Requests"}</h2>
            </div>
          </div>

          <div className="supp-list">
            {visibleTickets.map((ticket) => {
              const draft = drafts[ticket._id] || {
                status: ticket.status,
                adminResponse: ticket.adminResponse || "",
              };
              const user   = ticket.user && typeof ticket.user === "object" ? ticket.user : null;
              const cfg    = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.closed;
              const catIcon= CATEGORY_ICONS[ticket.category] || "📋";
              const isOpen = expanded[ticket._id];
              const isSaving = savingId === ticket._id;
              const draftCfg = STATUS_CONFIG[draft.status] || STATUS_CONFIG.closed;

              return (
                <article className="supp-ticket" key={ticket._id}>

                  {/* ── TICKET HEADER ─── */}
                  <div className="supp-ticket-top">
                    <div className="supp-ticket-icon-col">
                      <div className="supp-ticket-cat-icon">{catIcon}</div>
                    </div>

                    <div className="supp-ticket-main">
                      <div className="supp-ticket-title-row">
                        <div>
                          <span className="supp-ticket-category">{ticket.category}</span>
                          <h3 className="supp-ticket-subject">{ticket.subject}</h3>
                        </div>
                        <span
                          className="supp-ticket-status-badge"
                          style={{ background: cfg.bg, color: cfg.color, borderColor: cfg.border }}
                        >
                          <span style={{ background: cfg.dot }} />
                          {cfg.label}
                        </span>
                      </div>

                      <p className="supp-ticket-message">{ticket.message}</p>

                      {/* ── META GRID ─── */}
                      <div className="supp-ticket-meta">
                        <div className="supp-meta-item">
                          <span className="supp-meta-icon">👤</span>
                          <div>
                            <small>Submitted by</small>
                            <strong>{user?.name || "Unavailable"}</strong>
                          </div>
                        </div>
                        <div className="supp-meta-item">
                          <span className="supp-meta-icon">📧</span>
                          <div>
                            <small>Email</small>
                            <strong>{user?.email || "Unavailable"}</strong>
                          </div>
                        </div>
                        <div className="supp-meta-item">
                          <span className="supp-meta-icon">🎓</span>
                          <div>
                            <small>Role</small>
                            <strong style={{ textTransform: "capitalize" }}>{user?.role || "Unavailable"}</strong>
                          </div>
                        </div>
                        <div className="supp-meta-item">
                          <span className="supp-meta-icon">🕐</span>
                          <div>
                            <small>Submitted</small>
                            <strong>{formatDate(ticket.createdAt)}</strong>
                          </div>
                        </div>
                      </div>

                      {/* Previous admin response (read-only display) */}
                      {ticket.adminResponse && !isOpen && (
                        <div className="supp-prev-response">
                          <span>💬</span>
                          <div>
                            <small>Previous response</small>
                            <p>{ticket.adminResponse}</p>
                          </div>
                        </div>
                      )}

                      {/* ── REF + TOGGLE ─── */}
                      <div className="supp-ticket-footer">
                        <span className="supp-ref">
                          <span>🔖</span>
                          Ref: <code>{ticket._id.slice(-8).toUpperCase()}</code>
                        </span>
                        <button
                          type="button"
                          className={`supp-respond-toggle${isOpen ? " open" : ""}`}
                          onClick={() => toggleExpanded(ticket._id)}
                        >
                          {isOpen ? "✕ Close Editor" : "✏️ Respond"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ── RESPONSE EDITOR (collapsible) ─── */}
                  {isOpen && (
                    <div className="supp-editor">
                      <div className="supp-editor-header">
                        <span>⚙️</span>
                        <div>
                          <h4>Manage Ticket</h4>
                          <p>Update the status and write a response for the user.</p>
                        </div>
                      </div>

                      <div className="supp-editor-body">
                        {/* Status selector */}
                        <div className="supp-editor-field">
                          <label htmlFor={`status-${ticket._id}`}>Update Status</label>
                          <div className="supp-status-select-wrap">
                            <span
                              className="supp-status-dot-live"
                              style={{ background: draftCfg.dot }}
                            />
                            <select
                              id={`status-${ticket._id}`}
                              value={draft.status}
                              onChange={(e) => updateDraft(ticket._id, "status", e.target.value)}
                              style={{ borderColor: draftCfg.border, color: draftCfg.color }}
                            >
                              {STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s === "in-progress" ? "In Progress"
                                    : s.charAt(0).toUpperCase() + s.slice(1)}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Response textarea */}
                        <div className="supp-editor-field supp-editor-field-full">
                          <label htmlFor={`response-${ticket._id}`}>
                            Response to User
                          </label>
                          <textarea
                            id={`response-${ticket._id}`}
                            value={draft.adminResponse}
                            onChange={(e) => updateDraft(ticket._id, "adminResponse", e.target.value)}
                            maxLength={2000}
                            rows={4}
                            placeholder="Write an update or response for the user…"
                          />
                          <div className="supp-char-count">
                            <span
                              style={{ color: draft.adminResponse.length > 1800 ? "#ef4444" : "#94a3b8" }}
                            >
                              {draft.adminResponse.length}/2000
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Editor actions */}
                      <div className="supp-editor-actions">
                        <button
                          type="button"
                          className="supp-cancel-edit-btn"
                          onClick={() => toggleExpanded(ticket._id)}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="supp-save-btn"
                          onClick={() => saveTicket(ticket)}
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <><span className="supp-btn-spinner" /> Saving…</>
                          ) : (
                            <>💾 Save Changes</>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminSupport;
