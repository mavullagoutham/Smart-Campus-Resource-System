
import "./LoadingSpinner.css";

const LoadingSpinner = ({
  message = "Preparing your campus experience...",
}) => {
  return (
    <div
      className="sc-loading-screen"
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div className="sc-loader-glow sc-loader-glow-one" />
      <div className="sc-loader-glow sc-loader-glow-two" />

      <div className="sc-loader-card">
        <div className="sc-loader-visual">
          <div className="sc-orbit sc-orbit-one" />
          <div className="sc-orbit sc-orbit-two" />

          <div className="sc-loader-logo">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 21 24 8l19 13"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 20v20h28V20M19 40V27h10v13"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 24h3m10 0h3"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="sc-loader-dot sc-dot-one" />
          <span className="sc-loader-dot sc-dot-two" />
          <span className="sc-loader-dot sc-dot-three" />
        </div>

        <p className="sc-loader-eyebrow">
          SMART CAMPUS
        </p>

        <h2>Everything in one place.</h2>

        <p className="sc-loader-message">
          {message}
        </p>

        <div
          className="sc-loader-track"
          aria-hidden="true"
        >
          <div className="sc-loader-progress" />
        </div>

        <div className="sc-loader-status">
          <span className="sc-status-indicator" />
          Connecting your campus experience
        </div>

        <p className="sc-loader-caption">
          Resource Booking &amp; Maintenance
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
