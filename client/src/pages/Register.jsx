import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(
        form.name,
        form.email,
        form.password,
        form.role
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modern-login-page register-modern-page">
      {/* Left campus panel — reuses the login design */}
      <section className="login-image-section">
        <div className="login-image-overlay">
          <div className="login-brand-icon" aria-hidden="true">
            🏫
          </div>

          <p className="login-eyebrow">JOIN SMART CAMPUS</p>

          <h1>
            Your Campus,
            <br />
            One Smart Platform.
          </h1>

          <p className="login-description">
            Create your account to explore campus facilities,
            request bookings, and keep track of your activities
            through one convenient platform.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <span>✓</span>
              <p>Discover Campus Resources</p>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <p>Submit Booking Requests</p>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <p>Track Booking Status</p>
            </div>
          </div>
        </div>
      </section>

      {/* Right registration form */}
      <section className="modern-login-form-section">
        <div className="modern-login-form register-form-content">
          <div className="login-heading">
            <span className="login-small-title">
              GET STARTED
            </span>

            <h2>Create your account</h2>

            <p>
              Join Smart Campus to access campus resources.
            </p>
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="modern-input-group">
              <label htmlFor="register-name">
                Full Name
              </label>

              <div className="modern-input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  👤
                </span>

                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="modern-input-group">
              <label htmlFor="register-email">
                Email Address
              </label>

              <div className="modern-input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  ✉
                </span>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="modern-input-group">
              <label htmlFor="register-password">
                Password
              </label>

              <div className="modern-input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  🔒
                </span>

                <input
                  id="register-password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>

              <small className="register-password-hint">
                Use at least 6 characters.
              </small>
            </div>

            <div className="modern-input-group">
              <label htmlFor="register-role">
                Account Type
              </label>

              <div className="modern-input-wrapper register-select-wrapper">
                <span className="input-icon" aria-hidden="true">
                  ▣
                </span>

                <select
                  id="register-role"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  required
                >
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="modern-login-button"
              disabled={submitting}
            >
              {submitting
                ? "Creating account..."
                : "Create Account"}

              {!submitting && (
                <span className="login-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </button>
          </form>

          <div className="login-divider">
            <span />
            <p>Already registered?</p>
            <span />
          </div>

          <Link
            to="/login"
            className="modern-register-button"
          >
            Sign In
          </Link>

          <p className="login-footer-text">
            Smart Campus Resource Booking &amp; Maintenance System
          </p>
        </div>
      </section>
    </div>
  );
};

export default Register;