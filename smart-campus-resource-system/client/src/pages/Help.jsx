
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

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
  { value: "booking", label: "Booking issue" },
  { value: "resource", label: "Resource issue" },
  { value: "maintenance", label: "Maintenance" },
  { value: "account", label: "Account issue" },
  { value: "technical", label: "Technical problem" },
  { value: "other", label: "Other" },
];

const statusLabels = {
  open: "Open",
  "in-progress": "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const Help = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [form, setForm] = useState({
    category: "booking",
    subject: "",
    message: "",
  });
  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  const loadTickets = async () => {
    setLoadingTickets(true);

    try {
      const response = await api.get("/support/mine");
      setTickets(response.data.tickets || []);
    } catch {
      setError(
        "We couldn't load your support history. You can still submit a request."
      );
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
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
        category: form.category,
        subject,
        message,
      });

      setSuccess(
        `${response.data.message} Your reference ID is ${response.data.ticket._id}.`
      );

      setForm({
        category: "booking",
        subject: "",
        message: "",
      });

      await loadTickets();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't submit your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="help-page">
      <section className="help-hero">
        <div className="help-hero-content">
          <span className="help-eyebrow">
            <span className="help-eyebrow-dot" />
            SMART CAMPUS SUPPORT
          </span>

          <h1>
            How can we
            <span> help you today?</span>
          </h1>

          <p>
            Find answers, resolve booking issues, and get help with your
            campus resources — all in one place.
          </p>

          <label className="help-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for booking, resources, account..."
              aria-label="Search frequently asked questions"
            />
            <span className="help-search-hint">FAQ</span>
          </label>

          <div className="help-hero-links">
            <Link to="/resources">Browse resources ↗</Link>
            <Link to="/guidelines">Read guidelines ↗</Link>
          </div>
        </div>

        <div className="help-hero-art" aria-hidden="true">
          <div className="help-art-orbit help-art-orbit-one" />
          <div className="help-art-orbit help-art-orbit-two" />

          <div className="help-art-card">
            <div className="help-art-icon">?</div>
            <span>We're here to help</span>
            <strong>Campus support</strong>
            <div className="help-art-lines">
              <i />
              <i />
              <i />
            </div>
            <div className="help-art-badge">Support centre</div>
          </div>
        </div>
      </section>

      <section className="help-quick-links">
        <Link to="/resources" className="help-quick-card">
          <span className="help-quick-icon">▦</span>
          <span>
            <strong>Resources</strong>
            <small>Find campus facilities</small>
          </span>
          <span className="help-quick-arrow">↗</span>
        </Link>

        <Link to="/my-bookings" className="help-quick-card">
          <span className="help-quick-icon">◷</span>
          <span>
            <strong>My Bookings</strong>
            <small>Track booking requests</small>
          </span>
          <span className="help-quick-arrow">↗</span>
        </Link>

        <Link to="/guidelines" className="help-quick-card">
          <span className="help-quick-icon">☷</span>
          <span>
            <strong>User Guidelines</strong>
            <small>Learn how the system works</small>
          </span>
          <span className="help-quick-arrow">↗</span>
        </Link>
      </section>

      <section className="help-main-grid">
        <div className="help-faq-section">
          <div className="help-section-heading">
            <div>
              <span className="help-section-label">HELP CENTRE</span>
              <h2>Frequently asked questions</h2>
              <p>Quick answers to common campus booking questions.</p>
            </div>

            <span className="help-result-count">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? "result" : "results"}
            </span>
          </div>

          <div className="help-filter-list">
            {["All", "Bookings", "Resources", "Account"].map((category) => (
              <button
                key={category}
                type="button"
                className={`help-filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="help-faq-list">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <details
                  className="help-faq-item"
                  key={faq.question}
                  open={index === 0 && Boolean(search.trim())}
                >
                  <summary>
                    <span>{faq.question}</span>
                    <span className="help-faq-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))
            ) : (
              <div className="help-empty">
                <span>⌕</span>
                <h3>No matching questions</h3>
                <p>
                  Try a different search term or choose another category.
                </p>
                <button
                  type="button"
                  className="help-text-button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          <div className="help-still-need">
            <span className="help-still-icon">✦</span>
            <div>
              <strong>Still need help?</strong>
              <p>
                Send us a support request and check its status below.
              </p>
            </div>
            <a href="#contact-support">Contact support ↓</a>
          </div>
        </div>

        <aside className="help-contact-card" id="contact-support">
          <div className="help-contact-heading">
            <span className="help-section-label">CONTACT SUPPORT</span>
            <h2>Tell us what's happening.</h2>
            <p>
              Give us a few details so the campus team can understand your
              issue.
            </p>
          </div>

          {success && (
            <div className="help-alert help-alert-success" role="status">
              <strong>Request submitted</strong>
              <p>{success}</p>
            </div>
          )}

          {error && (
            <div className="help-alert help-alert-error" role="alert">
              {error}
            </div>
          )}

          <form className="help-contact-form" onSubmit={handleSubmit}>
            <label htmlFor="help-category">What do you need help with?</label>
            <select
              id="help-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>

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

            <div className="help-label-row">
              <label htmlFor="help-message">Description</label>
              <span>{form.message.length}/2000</span>
            </div>

            <textarea
              id="help-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Include any details that may help us understand the issue..."
              rows={5}
              maxLength={2000}
              required
            />

            <button
              type="submit"
              className="help-submit-button"
              disabled={submitting}
            >
              {submitting ? "Submitting request..." : "Submit support request →"}
            </button>

            <p className="help-form-note">
              Your request is associated with your signed-in account.
            </p>
          </form>
        </aside>
      </section>

      <section className="help-history-section">
        <div className="help-section-heading">
          <div>
            <span className="help-section-label">YOUR REQUESTS</span>
            <h2>Support request history</h2>
            <p>Review the support requests you have submitted.</p>
          </div>

          <span className="help-result-count">
            {tickets.length} {tickets.length === 1 ? "request" : "requests"}
          </span>
        </div>

        {loadingTickets ? (
          <div className="help-history-state">
            <span className="help-mini-spinner" />
            Loading your support history...
          </div>
        ) : tickets.length === 0 ? (
          <div className="help-history-state">
            <span className="help-history-empty-icon">✉</span>
            <strong>No support requests yet</strong>
            <p>Your submitted requests will appear here.</p>
          </div>
        ) : (
          <div className="help-ticket-list">
            {tickets.map((ticket) => (
              <article className="help-ticket" key={ticket._id}>
                <div className="help-ticket-main">
                  <span className="help-ticket-category">
                    {categories.find((item) => item.value === ticket.category)
                      ?.label || ticket.category}
                  </span>
                  <h3>{ticket.subject}</h3>
                  <p>{ticket.message}</p>
                  <small>
                    Submitted {formatDate(ticket.createdAt)} · Reference:{" "}
                    {ticket._id}
                  </small>

                  {ticket.adminResponse && (
                    <div className="help-admin-response">
                      <strong>Administrator response</strong>
                      <p>{ticket.adminResponse}</p>
                    </div>
                  )}
                </div>

                <span
                  className={`help-ticket-status status-${ticket.status}`}
                >
                  {statusLabels[ticket.status] || ticket.status}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="help-bottom-banner">
        <div>
          <span className="help-section-label">SMART CAMPUS</span>
          <h2>We're here to make campus life easier.</h2>
          <p>
            Explore campus facilities and manage your bookings from one place.
          </p>
        </div>

        <Link to="/resources" className="help-bottom-button">
          Explore resources →
        </Link>
      </section>
    </div>
  );
};

export default Help;
