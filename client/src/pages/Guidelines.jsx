import { Link } from "react-router-dom";

/* ── static data ───────────────────────────────────────── */
const dos = [
  "Use your own registered account for all bookings.",
  "Check resource details and availability before submitting.",
  "Select the correct date, start time, and end time.",
  "Wait for admin approval before treating a booking as confirmed.",
  "Check your dashboard regularly for status updates.",
  "Report incorrect or outdated resource information.",
  "Leave resources in the same condition you found them.",
];

const donts = [
  "Do not assume a pending request is automatically approved.",
  "Do not submit overlapping or duplicate booking requests.",
  "Do not attempt to book resources marked as unavailable.",
  "Do not share your login credentials with others.",
  "Do not enter false information in booking requests.",
  "Do not misuse campus facilities for unauthorised purposes.",
];

const statuses = [
  { dot: "pending",  label: "Pending",  desc: "Your request is waiting for an admin decision.", icon: "⏳" },
  { dot: "approved", label: "Approved", desc: "Your booking request has been accepted.",         icon: "✅" },
  { dot: "rejected", label: "Rejected", desc: "Your booking request was not approved.",          icon: "❌" },
];

const steps = [
  { n: "1", icon: "🔑", title: "Log in",             desc: "Sign in with your registered campus account." },
  { n: "2", icon: "🔍", title: "Browse Resources",   desc: "Find the campus facility you need." },
  { n: "3", icon: "📋", title: "Check Availability", desc: "Review the resource details and open slots." },
  { n: "4", icon: "📅", title: "Choose Date & Time", desc: "Pick a suitable date and time window." },
  { n: "5", icon: "📤", title: "Submit Request",     desc: "Send your booking request for review." },
  { n: "6", icon: "⏳", title: "Await Approval",     desc: "The administrator will review and respond." },
  { n: "7", icon: "🔔", title: "Check Status",       desc: "Track the result in My Bookings." },
];

/* ── component ─────────────────────────────────────────── */
const Guidelines = () => (
  <div className="p3-guide">

    
    {/* ── HERO ──────────────────────────────────────────── */}
    <section className="p3-guide-hero">
      <div className="p3-guide-hero-inner p3-guide-hero-layout">

        {/* Left side: introduction */}
        <div className="p3-guide-hero-content">
          <span className="p3-eyebrow p3-eyebrow-light">
            USER GUIDE
          </span>

          <h1>
            Book smarter.
            <br />
            <span>Use resources better.</span>
          </h1>

          <p>
            A simple guide to using campus resources responsibly.
            Follow these steps to submit correct booking requests,
            protect your account, and track your approvals.
          </p>

          <div className="p3-guide-hero-pills">
            <span>📚 Fair Usage</span>
            <span>🔒 Account Security</span>
            <span>✅ Correct Booking</span>
          </div>

          <Link to="/resources" className="p3-btn-primary">
            Explore Resources →
          </Link>
        </div>

        {/* Right side: decorative booking illustration */}
        <div className="p3-guide-hero-art" aria-hidden="true">
          <div className="p3-guide-art-orbit p3-guide-orbit-one" />
          <div className="p3-guide-art-orbit p3-guide-orbit-two" />

          <div className="p3-guide-art-main">
            <div className="p3-guide-art-icon">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M15.5 8.25H9a3 3 0 0 0-3 3v12.5a2 2 0 0 0 2 2h7.5m1-17.5H23a3 3 0 0 1 3 3v8.25M16 8.25v17.5m-6.5-12h3m-3 4h3m7-4h2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="23" cy="23" r="5" fill="#22c55e" />
                <path
                  d="m20.8 23 1.45 1.45 2.95-3.1"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <strong>Campus Guide</strong>
            <span>Booking essentials</span>

            <div className="p3-guide-art-progress">
              <span />
            </div>

            <div className="p3-guide-art-check">
              <span>✓</span>
              Booking made simple
            </div>
          </div>

          <div className="p3-guide-floating p3-guide-float-one">
            📅 Easy Booking
          </div>

          <div className="p3-guide-floating p3-guide-float-two">
            ✅ Fair Usage
          </div>
        </div>

      </div>
    </section>


    <div className="p3-guide-body">

      {/* ── NOTICE BANNER ─────────────────────────────── */}
      <div className="p3-guide-notice">
        <div className="p3-guide-notice-icon">💡</div>
        <div>
          <h3>Before you make a booking</h3>
          <p>
            Sign in with your campus account, verify resource
            availability, and carefully review the date and time
            before submitting. Pending bookings are <strong>not</strong>
            {" "}confirmed until an admin approves them.
          </p>
        </div>
      </div>

      {/* ── DOS & DON'TS ──────────────────────────────── */}
      <section className="p3-guide-section p3-rules-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">BOOKING BEST PRACTICES</span>
          <h2>The essentials for responsible booking</h2>
          <p>Follow these simple rules to keep the booking process smooth for everyone.</p>
        </div>
        <div className="p3-guide-rules">
          {/* Dos */}
          <section className="p3-rules-card p3-rules-good">
            <div className="p3-rules-header p3-rules-header-good">
              <span className="p3-rules-badge-good">✓</span>
              <div>
                <h2>Do's</h2>
                <p>Recommended habits</p>
              </div>
            </div>
            <ul className="p3-rules-list">
              {dos.map((text) => (
                <li key={text} className="p3-rules-item p3-rules-item-good">
                  <span className="p3-rules-mark-good">✓</span>
                  {text}
                </li>
              ))}
            </ul>
          </section>

          {/* Don'ts */}
          <section className="p3-rules-card p3-rules-bad">
            <div className="p3-rules-header p3-rules-header-bad">
              <span className="p3-rules-badge-bad">✕</span>
              <div>
                <h2>Don'ts</h2>
                <p>Actions to avoid</p>
              </div>
            </div>
            <ul className="p3-rules-list">
              {donts.map((text) => (
                <li key={text} className="p3-rules-item p3-rules-item-bad">
                  <span className="p3-rules-mark-bad">✕</span>
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      {/* ── STATUS MEANINGS ───────────────────────────── */}
      <section className="p3-guide-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">BOOKING STATUSES</span>
          <h2>Understanding your booking status</h2>
        </div>
        <div className="p3-status-grid">
          {statuses.map(({ dot, label, desc, icon }) => (
            <div className={`p3-status-card p3-status-${dot}`} key={dot}>
              <div className="p3-status-icon">{icon}</div>
              <div className="p3-status-dot-wrap">
                <span className={`p3-status-dot p3-dot-${dot}`} />
                <strong>{label}</strong>
              </div>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOOKING PROCESS ───────────────────────────── */}
      <section className="p3-guide-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">BOOKING PROCESS</span>
          <h2>Seven steps to book a resource</h2>
          <p>Follow this simple process to successfully book a campus facility.</p>
        </div>
        <div className="p3-process-steps">
          {steps.map(({ n, icon, title, desc }) => (
            <div className="p3-proc-step" key={n}>
              <div className="p3-proc-num">{n}</div>
              <div className="p3-proc-icon">{icon}</div>
              <div className="p3-proc-text">
                <strong>{title}</strong>
                <span>{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="p3-guide-cta">
        <div className="p3-guide-cta-inner">
          <div className="p3-guide-cta-copy">
            <h2>Ready to find a resource?</h2>
            <p>Browse available campus facilities and submit your first booking.</p>
          </div>
          <div className="p3-guide-cta-actions">
            <Link to="/resources" className="p3-btn-primary">Explore Resources →</Link>
            <Link to="/help"      className="p3-btn-ghost-white">Help & Contact</Link>
          </div>
        </div>
      </section>

    </div>
  </div>
);

export default Guidelines;
