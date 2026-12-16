
import { Link } from "react-router-dom";

const features = [
  {
    icon: "⌕",
    title: "Easy Resource Search",
    description:
      "Find classrooms, laboratories, projectors, seminar halls, and other campus facilities.",
  },
  {
    icon: "▦",
    title: "Simple Booking",
    description:
      "Submit booking requests and check their status from your personal dashboard.",
  },
  {
    icon: "✓",
    title: "Availability & Approval",
    description:
      "Check resource availability and follow booking decisions made by the administrator.",
  },
  {
    icon: "⚙",
    title: "Maintenance Updates",
    description:
      "View resource maintenance status so you can avoid booking unavailable facilities.",
  },
];

const steps = [
  {
    number: "01",
    title: "Explore resources",
    description: "Browse campus facilities and review their details.",
  },
  {
    number: "02",
    title: "Submit a request",
    description: "Choose a suitable time and submit your booking request.",
  },
  {
    number: "03",
    title: "Track your booking",
    description: "Check whether your request is pending, approved, or rejected.",
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <section className="home-hero home-hero-modern">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            SMARTER CAMPUS. SIMPLER BOOKINGS.
          </span>

          <h1>
            Your Campus Resources,
            <span> One Smart Platform.</span>
          </h1>

          <p className="home-hero-description">
            Discover campus facilities, request bookings, track approvals,
            and stay informed about maintenance — all in one place.
          </p>

          <div className="home-actions">
            <Link to="/resources" className="btn btn-primary">
              Explore Resources →
            </Link>

            <Link to="/guidelines" className="btn btn-secondary">
              How to Get Started
            </Link>
          </div>

          <div className="home-trust-note">
            <span className="home-trust-dot" />
            Designed for students, faculty, and campus administrators
          </div>
        </div>

        <div className="home-hero-visual" aria-hidden="true">
          <div className="home-visual-orbit home-visual-orbit-one" />
          <div className="home-visual-orbit home-visual-orbit-two" />

          <div className="home-campus-icon">⌂</div>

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
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <span className="home-section-label">WHAT YOU CAN DO</span>
          <h2>Everything you need, in one place</h2>
          <p>
            A convenient way to manage campus resources and booking requests.
          </p>
        </div>

        <div className="home-feature-grid">
          {features.map((feature) => (
            <article className="home-feature-card" key={feature.title}>
              <div className="home-feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-process-section">
        <div className="home-section-heading">
          <span className="home-section-label">THREE SIMPLE STEPS</span>
          <h2>How it works</h2>
          <p>From searching for a resource to tracking your request.</p>
        </div>

        <div className="home-process-grid">
          {steps.map((step) => (
            <article className="home-process-card" key={step.number}>
              <span className="home-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-about-strip">
        <div>
          <span className="home-section-label">ABOUT THE PROJECT</span>
          <h2>Better campus resource management</h2>
          <p>
            Smart Campus helps organize resource bookings, approval workflows,
            and maintenance information through a centralized platform.
          </p>
        </div>

        <Link to="/about" className="btn btn-primary">
          Learn About Us →
        </Link>
      </section>

      <section className="home-help-strip">
        <div>
          <h2>Need help using the system?</h2>
          <p>
            Read the usage guidelines or visit the Help & Contact page.
          </p>
        </div>

        <Link to="/help" className="btn btn-secondary">
          Get Help
        </Link>
      </section>
    </div>
  );
};

export default Home;
