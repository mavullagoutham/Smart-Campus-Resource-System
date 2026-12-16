
import { Link } from "react-router-dom";

const features = [
  {
    icon: "🔎",
    title: "Find resources easily",
    description:
      "Discover classrooms, laboratories, seminar halls and campus equipment using search and filters.",
    className: "home-feature-blue",
  },
  {
    icon: "📅",
    title: "Request bookings",
    description:
      "Choose a resource, select a suitable date and time, and submit your booking request.",
    className: "home-feature-purple",
  },
  {
    icon: "✓",
    title: "Track approvals",
    description:
      "Check your booking status and know whether your request is pending, approved or rejected.",
    className: "home-feature-green",
  },
  {
    icon: "🛠️",
    title: "Stay informed",
    description:
      "View maintenance information and avoid requesting resources that are unavailable.",
    className: "home-feature-orange",
  },
];

const steps = [
  { number: "01", icon: "🔎", title: "Find a resource" },
  { number: "02", icon: "📋", title: "Submit a request" },
  { number: "03", icon: "✓", title: "Admin approval" },
  { number: "04", icon: "🎉", title: "Booking confirmed" },
];

const roles = [
  {
    icon: "🎓",
    title: "Students",
    description:
      "Explore campus facilities, request bookings and track your booking activity.",
  },
  {
    icon: "👨‍🏫",
    title: "Faculty",
    description:
      "Request resources for academic activities and monitor booking decisions.",
  },
  {
    icon: "🛡️",
    title: "Administrators",
    description:
      "Manage campus resources, review requests and monitor maintenance.",
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* HERO */}
      <section className="home-hero-new">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            <span className="home-live-dot" />
            SMART CAMPUS RESOURCE SYSTEM
          </span>

          <h1>
            Your campus.
            <br />
            Your resources.
            <br />
            <span>One smart platform.</span>
          </h1>

          <p className="home-hero-description">
            Discover campus facilities, request bookings, track approvals
            and stay informed about resource availability — all in one place.
          </p>

          <div className="home-hero-buttons">
            <Link to="/resources" className="home-primary-btn">
              Explore Resources <span>→</span>
            </Link>
            <Link to="/guidelines" className="home-secondary-btn">
              How to Get Started
            </Link>
          </div>

          <div className="home-trust-line">
            <span>✓</span>
            Designed for students, faculty and administrators
          </div>
        </div>

        {/* CSS campus illustration */}
        <div className="home-hero-art" aria-hidden="true">
          <div className="home-art-ring home-art-ring-one" />
          <div className="home-art-ring home-art-ring-two" />

          <div className="home-campus-symbol">
            <span>🏫</span>
            <strong>Smart Campus</strong>
            <small>Resource Management</small>
          </div>

          <div className="home-floating-card home-floating-top">
            <span className="home-floating-icon">✓</span>
            <div>
              <strong>Easy booking</strong>
              <small>Request in a few steps</small>
            </div>
          </div>

          <div className="home-floating-card home-floating-bottom">
            <span className="home-floating-icon">▦</span>
            <div>
              <strong>Campus resources</strong>
              <small>Find what you need</small>
            </div>
          </div>
        </div>

        <div className="home-hero-decoration home-decoration-one" />
        <div className="home-hero-decoration home-decoration-two" />
      </section>

      {/* FEATURES */}
      <section className="home-section home-features-section">
        <div className="home-section-heading">
          <span className="home-section-label">WHAT YOU CAN DO</span>
          <h2>Everything you need, in one place</h2>
          <p>
            A simpler way to discover and manage campus facilities.
          </p>
        </div>

        <div className="home-features-grid">
          {features.map((feature) => (
            <article
              className={`home-feature-card ${feature.className}`}
              key={feature.title}
            >
              <div className="home-feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="home-feature-decoration" />
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section home-workflow-section">
        <div className="home-section-heading">
          <span className="home-section-label">SIMPLE BOOKING PROCESS</span>
          <h2>From discovery to confirmation</h2>
          <p>Four simple steps to request a campus resource.</p>
        </div>

        <div className="home-workflow">
          {steps.map((step, index) => (
            <div className="home-workflow-item" key={step.number}>
              <div className="home-workflow-node">
                <span>{step.icon}</span>
              </div>
              <small>{step.number}</small>
              <h3>{step.title}</h3>
              {index !== steps.length - 1 && (
                <span className="home-workflow-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* USER ROLES */}
      <section className="home-section home-roles-section">
        <div className="home-section-heading">
          <span className="home-section-label">MADE FOR YOUR CAMPUS</span>
          <h2>One platform. Three user roles.</h2>
          <p>Each user gets features suited to their responsibilities.</p>
        </div>

        <div className="home-roles-grid">
          {roles.map((role) => (
            <article className="home-role-card" key={role.title}>
              <div className="home-role-icon">{role.icon}</div>
              <div>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
              </div>
              <span className="home-role-line" />
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-final-cta">
        <div className="home-cta-circle home-cta-circle-one" />
        <div className="home-cta-circle home-cta-circle-two" />

        <div className="home-cta-content">
          <span className="home-cta-label">SMARTER CAMPUS MANAGEMENT</span>
          <h2>Ready to explore your campus resources?</h2>
          <p>
            Find available facilities and make your booking request
            through one convenient platform.
          </p>

          <div className="home-cta-actions">
            <Link to="/resources" className="home-cta-primary">
              Browse Resources →
            </Link>
            <Link to="/help" className="home-cta-secondary">
              Help &amp; Contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
