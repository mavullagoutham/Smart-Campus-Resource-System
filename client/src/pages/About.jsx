import { Link } from "react-router-dom";

/* ── static data ───────────────────────────────────────── */
const roles = [
  {
    icon: "🎓",
    title: "For Students",
    desc:  "Browse available campus resources, submit booking requests, and track your request history — all from one simple dashboard.",
    accent: "#315EF4",
    bg:    "linear-gradient(135deg,#eff6ff 0%,#e0e7ff 100%)",
  },
  {
    icon: "👨‍🏫",
    title: "For Faculty",
    desc:  "Request seminar halls, labs, and equipment for academic sessions. Monitor approval status and plan your sessions efficiently.",
    accent: "#0891b2",
    bg:    "linear-gradient(135deg,#ecfeff 0%,#cffafe 100%)",
  },
  {
    icon: "🛡️",
    title: "For Administrators",
    desc:  "Manage all campus resources, approve or reject booking requests, schedule maintenance, and access system-wide analytics.",
    accent: "#7c3aed",
    bg:    "linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)",
  },
];

const features = [
  { icon: "🔍", title: "Resource Discovery",       desc: "Browse all campus facilities with search, type, and location filters." },
  { icon: "📅", title: "Online Booking Requests",  desc: "Submit booking requests from any device at any time." },
  { icon: "✅", title: "Booking Approval",          desc: "Admins review, approve, or reject requests with a single click." },
  { icon: "🔧", title: "Maintenance Tracking",     desc: "Mark resources as under maintenance to prevent double-booking." },
  { icon: "🕘", title: "Booking History",           desc: "Full record of past, completed, and cancelled booking activities." },
  { icon: "🔐", title: "Role-Based Access",         desc: "Students, Faculty, and Admins each have tailored feature access." },
];

const workflow = [
  { step: "01", label: "Find Resource",         icon: "🔍" },
  { step: "02", label: "Submit Booking",         icon: "📋" },
  { step: "03", label: "Admin Approval",         icon: "✅" },
  { step: "04", label: "Booking Confirmed",      icon: "🎉" },
];

/* ── component ─────────────────────────────────────────── */
const About = () => (
  <div className="p3-about">

    {/* ── HERO ──────────────────────────────────────────── */}
    <section className="p3-about-hero">
      <div className="p3-about-hero-inner">
        <div className="p3-about-hero-content">
          <span className="p3-eyebrow">ABOUT SMART CAMPUS</span>
          <h1>
            Campus Resource Management,<br />
            <span>Reimagined.</span>
          </h1>
          <p>
            Smart Campus is a centralized platform that simplifies how
            students, faculty, and administrators discover resources,
            manage bookings, and track maintenance — all in one place.
          </p>
          <div className="p3-about-hero-actions">
            <Link to="/resources" className="p3-btn-primary">Explore Resources →</Link>
            <Link to="/guidelines" className="p3-btn-ghost">Read Guidelines</Link>
          </div>
        </div>
        <div className="p3-about-hero-visual" aria-hidden="true">
          <div className="p3-hv-ring p3-hv-ring-1" />
          <div className="p3-hv-ring p3-hv-ring-2" />
          <div className="p3-hv-ring p3-hv-ring-3" />
          <div className="p3-hv-center">🏫</div>
          <div className="p3-hv-badge p3-hv-b1">📅 Easy Booking</div>
          <div className="p3-hv-badge p3-hv-b2">🔍 Find Resources</div>
          <div className="p3-hv-badge p3-hv-b3">✅ Quick Approval</div>
        </div>
      </div>
    </section>

    <div className="p3-about-body">

      {/* ── OBJECTIVE ─────────────────────────────────── */}
      <section className="p3-about-objective">
        <div className="p3-about-obj-icon">🎯</div>
        <div>
          <span className="p3-eyebrow">OUR OBJECTIVE</span>
          <h2>Why Smart Campus exists</h2>
          <p>
            To give students and faculty a convenient way to discover
            resources, submit booking requests, and track decisions —
            while giving administrators powerful tools to manage campus
            facilities and maintenance efficiently.
          </p>
        </div>
      </section>

      {/* ── ROLE CARDS ────────────────────────────────── */}
      <section className="p3-about-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">WHO USES IT</span>
          <h2>Built for every campus role</h2>
        </div>
        <div className="p3-about-roles">
          {roles.map(({ icon, title, desc, accent, bg }) => (
            <article className="p3-role-card" key={title} style={{ "--role-accent": accent, "--role-bg": bg }}>
              <div className="p3-role-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="p3-role-bar" />
            </article>
          ))}
        </div>
      </section>

      {/* ── FEATURES GRID ─────────────────────────────── */}
      <section className="p3-about-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">SYSTEM CAPABILITIES</span>
          <h2>Everything you need, built in</h2>
          <p>Six core features that make campus resource management seamless.</p>
        </div>
        <div className="p3-features-grid">
          {features.map(({ icon, title, desc }) => (
            <div className="p3-feature-card" key={title}>
              <span className="p3-feature-icon">{icon}</span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WORKFLOW ──────────────────────────────────── */}
      <section className="p3-about-section">
        <div className="p3-section-heading">
          <span className="p3-eyebrow">HOW IT WORKS</span>
          <h2>Four simple steps</h2>
          <p>From finding a resource to confirmed booking in minutes.</p>
        </div>
        <div className="p3-workflow">
          {workflow.map(({ step, label, icon }, i) => (
            <div className="p3-wf-step" key={step}>
              <div className="p3-wf-icon">{icon}</div>
              <div className="p3-wf-num">{step}</div>
              <div className="p3-wf-label">{label}</div>
              {i < workflow.length - 1 && <div className="p3-wf-arrow" aria-hidden="true">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="p3-about-cta">
        <div className="p3-about-cta-inner">
          <h2>Ready to get started?</h2>
          <p>Discover what campus facilities are available right now.</p>
          <div className="p3-about-cta-actions">
            <Link to="/resources" className="p3-btn-primary">Browse Resources →</Link>
            <Link to="/help"      className="p3-btn-ghost-white">Help & Contact</Link>
          </div>
        </div>
      </section>

    </div>
  </div>
);

export default About;
