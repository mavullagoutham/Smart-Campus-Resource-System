import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

/* ── static data (unchanged) ──────────────────────────── */
const faqItems = [
  {
    category: "Bookings",
    question: "How do I book a campus resource?",
    answer:
      "Open Resources, select a facility, review its availability, choose a suitable date and time, and submit your booking request.",
  },
  {
    category: "Bookings",
    question: "How can I check my booking status?",
    answer:
      "Visit My Bookings or your dashboard to see the current status of your booking requests.",
  },
  {
    category: "Bookings",
    question: "What do the booking statuses mean?",
    answer:
      "Pending means you are waiting for a decision. Approved means your request was accepted. Rejected means it was not accepted.",
  },
  {
    category: "Resources",
    question: "Why is the booking button disabled?",
    answer:
      "The resource may be under maintenance, unavailable, or restricted by booking rules. Check the resource details before trying again.",
  },
  {
    category: "Resources",
    question: "How can I find a particular facility?",
    answer:
      "Open Resources and use the available search or filters to find the facility you need.",
  },
  {
    category: "Account",
    question: "Where can I find my previous bookings?",
    answer:
      "Use Booking History to review previous booking records, when available for your account.",
  },
  {
    category: "Account",
    question: "What should I do if I encounter an error?",
    answer:
      "Check your connection and try again. If the problem continues, submit a technical support request below.",
  },
];

const categories = [
  { value: "booking",     label: "Booking issue" },
  { value: "resource",    label: "Resource issue" },
  { value: "maintenance", label: "Maintenance" },
  { value: "account",     label: "Account issue" },
  { value: "technical",   label: "Technical problem" },
  { value: "other",       label: "Other" },
];

const statusLabels = {
  open:          "Open",
  "in-progress": "In progress",
  resolved:      "Resolved",
  closed:        "Closed",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: "numeric",
  });

/* ── quick-link cards ──────────────────────────────────── */
const quickLinks = [
  { to: "/resources",  icon: "🏫", title: "Resources",       sub: "Find campus facilities"     },
  { to: "/my-bookings",icon: "📅", title: "My Bookings",     sub: "Track booking requests"     },
  { to: "/guidelines", icon: "📋", title: "User Guidelines", sub: "Learn how the system works" },
];

/* ── component ─────────────────────────────────────────── */
const Help = () => {
  /* ── state (all preserved exactly) ───────────────────── */
  const [search,         setSearch]         = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [form,           setForm]           = useState({
    category: "booking", subject: "", message: "",
  });
  const [tickets,        setTickets]        = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [submitting,     setSubmitting]     = useState(false);
  const [error,          setError]          = useState("");
  const [success,        setSuccess]        = useState("");

  /* ── filtered FAQs (preserved exactly) ──────────────── */
  const filteredFaqs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return faqItems.filter((faq) => {
      const matchesCategory =
        activeCategory === "All" || faq.category === activeCategory;
      const matchesSearch =
        !term ||
        faq.question.toLowerCase().includes(term) ||
        faq.answer.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  /* ── load tickets (preserved exactly) ───────────────── */
  const loadTickets = async () => {
    setLoadingTickets(true);
    try {
      const response = await api.get("/support/mine");
      setTickets(response.data.tickets || []);
    } catch {
      setError(
        "We couldn't load your support history. You can still submit a request.",
      );
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => { loadTickets(); }, []);

  /* ── form handlers (preserved exactly) ──────────────── */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    const subject = form.subject.trim();
    const message = form.message.trim();
    if (!subject || !message) {
      setError("Please complete the subject and message fields.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await api.post("/support", {
        category: form.category, subject, message,
      });
      setSuccess(
        `${response.data.message} Your reference ID is ${response.data.ticket._id}.`,
      );
      setForm({ category: "booking", subject: "", message: "" });
      await loadTickets();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't submit your request. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* ── render ──────────────────────────────────────────── */
  return (
    <div className="p3-help">

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="p3-help-hero">
        <div className="p3-help-hero-inner">
          <div className="p3-help-hero-content">
            <span className="p3-eyebrow p3-eyebrow-light">SMART CAMPUS SUPPORT</span>
            <h1>
              How can we{" "}
              <span className="p3-help-heading-accent">help you today?</span>
            </h1>
            <p>
              Find answers, resolve booking issues, and get help with your
              campus resources — all in one place.
            </p>

            {/* Search — drives FAQ filter below */}
            <div className="p3-help-search-wrap">
              <span className="p3-help-search-icon" aria-hidden="true">🔍</span>
              <input
                type="search"
                className="p3-help-search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search frequently asked questions…"
                aria-label="Search FAQs"
              />
              {search && (
                <button
                  className="p3-help-search-clear"
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="p3-help-hero-links">
              <Link to="/resources">Browse resources ↗</Link>
              <Link to="/guidelines">Read guidelines ↗</Link>
            </div>
          </div>

          {/* Decorative art panel */}
          <div className="p3-help-hero-art" aria-hidden="true">
            <div className="p3-help-art-card">
              <div className="p3-help-art-icon">💬</div>
              <strong>Campus Support</strong>
              <span>We're here to help</span>
              <div className="p3-help-art-lines">
                <i /><i /><i />
              </div>
              <span className="p3-help-art-badge">Support Centre</span>
            </div>
          </div>
        </div>
      </section>

      <div className="p3-help-body">

        {/* ── QUICK LINKS ─────────────────────────────── */}
        <div className="p3-help-quick-links">
          {quickLinks.map(({ to, icon, title, sub }) => (
            <Link to={to} className="p3-help-quick-card" key={to}>
              <span className="p3-help-quick-icon">{icon}</span>
              <div className="p3-help-quick-text">
                <strong>{title}</strong>
                <span>{sub}</span>
              </div>
              <span className="p3-help-quick-arrow">↗</span>
            </Link>
          ))}
        </div>

        {/* ── MAIN GRID ───────────────────────────────── */}
        <div className="p3-help-grid">

          {/* LEFT — FAQ ─────────────────────────────── */}
          <div className="p3-help-faq-col">
            <div className="p3-help-section-heading">
              <div>
                <span className="p3-eyebrow">HELP CENTRE</span>
                <h2>Frequently asked questions</h2>
                <p>Quick answers to common campus booking questions.</p>
              </div>
              <span className="p3-help-result-count">
                {filteredFaqs.length}&nbsp;
                {filteredFaqs.length === 1 ? "result" : "results"}
              </span>
            </div>

            {/* Category filter pills */}
            <div className="p3-help-cat-filters">
              {["All", "Bookings", "Resources", "Account"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`p3-help-cat-btn${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* FAQ accordion */}
            <div className="p3-help-faq-list">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, i) => (
                  <details
                    className="p3-help-faq-item"
                    key={faq.question}
                    open={i === 0 && Boolean(search.trim())}
                  >
                    <summary className="p3-help-faq-summary">
                      <span>{faq.question}</span>
                      <span className="p3-help-faq-toggle" aria-hidden="true">+</span>
                    </summary>
                    <div className="p3-help-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))
              ) : (
                <div className="p3-help-faq-empty">
                  <span>🔍</span>
                  <h3>No matching questions</h3>
                  <p>Try a different search term or choose another category.</p>
                  <button
                    type="button"
                    className="p3-btn-ghost-sm"
                    onClick={() => { setSearch(""); setActiveCategory("All"); }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Still need help */}
            <div className="p3-help-still-need">
              <span className="p3-help-still-icon">✦</span>
              <div>
                <strong>Still need help?</strong>
                <p>Send us a support request using the form on the right.</p>
              </div>
              <a href="#contact-support" className="p3-btn-ghost-sm">
                Contact support ↓
              </a>
            </div>
          </div>

          {/* RIGHT — CONTACT FORM ────────────────────── */}
          <aside className="p3-help-contact" id="contact-support">
            <div className="p3-help-contact-header">
              <span className="p3-eyebrow">CONTACT SUPPORT</span>
              <h2>Tell us what's happening.</h2>
              <p>Give us a few details and the campus team will respond.</p>
            </div>

            {/* Success / error alerts */}
            {success && (
              <div className="p3-help-alert p3-help-alert-ok" role="status">
                <span>✓</span>
                <div>
                  <strong>Request submitted</strong>
                  <p>{success}</p>
                </div>
              </div>
            )}
            {error && (
              <div className="p3-help-alert p3-help-alert-err" role="alert">
                <span>⚠️</span>
                <p>{error}</p>
              </div>
            )}

            {/* Form — all handlers preserved exactly */}
            <form className="p3-help-form" onSubmit={handleSubmit} noValidate>
              <div className="p3-help-form-field">
                <label htmlFor="help-category">What do you need help with?</label>
                <select
                  id="help-category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="p3-help-form-field">
                <label htmlFor="help-subject">Subject</label>
                <input
                  id="help-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Briefly describe your issue"
                  maxLength={120}
                  required
                />
              </div>

              <div className="p3-help-form-field">
                <div className="p3-help-label-row">
                  <label htmlFor="help-message">Description</label>
                  <span className="p3-help-char-count">{form.message.length}/2000</span>
                </div>
                <textarea
                  id="help-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Include any details that may help us understand the issue…"
                  rows={5}
                  maxLength={2000}
                  required
                />
              </div>

              <button
                type="submit"
                className="p3-help-submit"
                disabled={submitting}
              >
                {submitting ? "Submitting…" : "Submit support request →"}
              </button>

              <p className="p3-help-form-note">
                Your request is associated with your signed-in account.
              </p>
            </form>
          </aside>
        </div>

        {/* ── SUPPORT HISTORY ─────────────────────────── */}
        <section className="p3-help-history">
          <div className="p3-help-section-heading">
            <div>
              <span className="p3-eyebrow">YOUR REQUESTS</span>
              <h2>Support request history</h2>
              <p>Review the support requests you have submitted.</p>
            </div>
            <span className="p3-help-result-count">
              {tickets.length}&nbsp;
              {tickets.length === 1 ? "request" : "requests"}
            </span>
          </div>

          {loadingTickets ? (
            <div className="p3-help-hist-state">
              <div className="p3-help-mini-spinner" />
              <span>Loading your support history…</span>
            </div>
          ) : tickets.length === 0 ? (
            <div className="p3-help-hist-state">
              <span className="p3-help-hist-empty-icon">✉️</span>
              <strong>No support requests yet</strong>
              <p>Your submitted requests will appear here.</p>
            </div>
          ) : (
            <div className="p3-help-ticket-list">
              {tickets.map((ticket) => (
                <article className="p3-help-ticket" key={ticket._id}>
                  <div className="p3-help-ticket-body">
                    <span className="p3-help-ticket-cat">
                      {categories.find((c) => c.value === ticket.category)?.label ||
                        ticket.category}
                    </span>
                    <h3>{ticket.subject}</h3>
                    <p>{ticket.message}</p>
                    <small>
                      Submitted {formatDate(ticket.createdAt)} · Ref:{" "}
                      {ticket._id}
                    </small>
                    {ticket.adminResponse && (
                      <div className="p3-help-admin-resp">
                        <strong>Administrator response</strong>
                        <p>{ticket.adminResponse}</p>
                      </div>
                    )}
                  </div>
                  <span className={`p3-help-ticket-status p3-ticket-${ticket.status}`}>
                    {statusLabels[ticket.status] || ticket.status}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ── BOTTOM BANNER ─────────────────────────── */}
        <section className="p3-help-bottom">
          <div className="p3-help-bottom-inner">
            <div>
              <h2>We're here to make campus life easier.</h2>
              <p>Explore campus facilities and manage your bookings from one place.</p>
            </div>
            <Link to="/resources" className="p3-btn-primary-white">
              Explore resources →
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Help;
