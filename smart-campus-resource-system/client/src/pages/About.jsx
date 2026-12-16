
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="info-page about-page">
      <section className="info-hero">
        <span className="home-section-label">ABOUT SMART CAMPUS</span>
        <h1>Making campus resources easier to manage.</h1>
        <p>
          Smart Campus Resource Booking & Maintenance System is a centralized
          platform designed to simplify access to campus facilities and improve
          the management of booking requests.
        </p>
      </section>

      <section className="info-card about-objective">
        <h2>Our objective</h2>
        <p>
          The objective of this project is to provide a convenient way for
          students and faculty to discover resources, request bookings, and
          track booking decisions while allowing administrators to manage
          resources and maintenance.
        </p>
      </section>

      <div className="info-grid about-roles">
        <article className="info-card about-role-card">
          <div className="home-feature-icon" aria-hidden="true">⌕</div>
          <h3>For students</h3>
          <p>
            Browse available resources, submit requests, and review your
            booking history.
          </p>
        </article>

        <article className="info-card about-role-card">
          <div className="home-feature-icon" aria-hidden="true">▦</div>
          <h3>For faculty</h3>
          <p>
            Request campus facilities for academic activities and track
            booking status.
          </p>
        </article>

        <article className="info-card about-role-card">
          <div className="home-feature-icon" aria-hidden="true">⚙</div>
          <h3>For administrators</h3>
          <p>
            Manage campus resources, review booking requests, and maintain
            resource availability information.
          </p>
        </article>
      </div>

      <section className="info-card about-benefits">
        <h2>Key benefits</h2>
        <ul className="info-list">
          <li>Centralized campus resource information.</li>
          <li>Organized booking requests and approval workflows.</li>
          <li>Better visibility of resource availability and maintenance.</li>
          <li>Booking history and status tracking.</li>
          <li>Role-based access to system features.</li>
        </ul>
      </section>

      <section className="info-cta">
        <h2>Ready to explore campus resources?</h2>
        <p>Start by viewing the resources available in the system.</p>
        <Link to="/resources" className="btn btn-primary">
          Browse Resources →
        </Link>
      </section>
    </div>
  );
};

export default About;
