
import { Link } from "react-router-dom";

const Guidelines = () => {
  return (
    <div className="info-page guidelines-page">
      <section className="info-hero">
        <span className="home-section-label">USER GUIDE</span>
        <h1>Welcome to Smart Campus</h1>
        <p>
          Follow these guidelines to make resource booking simple, fair,
          and organized.
        </p>
      </section>

      <div className="guideline-banner">
        <span className="guideline-banner-icon">✓</span>
        <div>
          <h2>Before you make a booking</h2>
          <p>
            Sign in with your account, check resource availability, and
            carefully review the selected date and time.
          </p>
        </div>
      </div>

      <div className="info-grid guideline-grid">
        <section className="info-card guideline-card guideline-good">
          <h2>Do's</h2>
          <ul className="info-list">
            <li>Use your own registered account.</li>
            <li>Check resource details before submitting a request.</li>
            <li>Select the correct date, start time, and end time.</li>
            <li>Wait for approval before treating a request as confirmed.</li>
            <li>Check your dashboard for booking status updates.</li>
            <li>Report incorrect resource or maintenance information.</li>
            <li>Use resources responsibly and leave them in good condition.</li>
          </ul>
        </section>

        <section className="info-card guideline-card guideline-avoid">
          <h2>Don'ts</h2>
          <ul className="info-list">
            <li>Do not assume a pending request is approved.</li>
            <li>Do not submit overlapping or duplicate requests.</li>
            <li>Do not attempt to book resources marked unavailable.</li>
            <li>Do not share your password with other users.</li>
            <li>Do not enter false information when booking.</li>
            <li>Do not misuse campus facilities.</li>
          </ul>
        </section>
      </div>

      <section className="info-card guideline-status-card">
        <h2>Understanding booking statuses</h2>
        <div className="guideline-status-list">
          <div>
            <span className="guideline-status-dot pending" />
            <strong>Pending</strong>
            <p>Your request is waiting for a decision.</p>
          </div>
          <div>
            <span className="guideline-status-dot approved" />
            <strong>Approved</strong>
            <p>Your request has been accepted.</p>
          </div>
          <div>
            <span className="guideline-status-dot rejected" />
            <strong>Rejected</strong>
            <p>Your request was not accepted.</p>
          </div>
        </div>
      </section>

      <section className="info-cta">
        <h2>Ready to get started?</h2>
        <p>Explore the resources and follow the booking process.</p>
        <Link to="/resources" className="btn btn-primary">
          Explore Resources →
        </Link>
      </section>
    </div>
  );
};

export default Guidelines;
