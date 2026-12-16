import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-login-page">

      {/* ================= LEFT IMAGE SECTION ================= */}

      <div className="login-image-section">

        <div className="login-image-overlay">

          <div className="login-brand-icon">
            🏫
          </div>

          <p className="login-eyebrow">
            SMART CAMPUS
          </p>

          <h1 className="login-hero-title">
            Campus Resource <br />
            <span>Management</span>
          </h1>

          <p className="login-description">
            Manage classrooms, seminar halls, laboratories,
            sports facilities and other campus resources
            from one intelligent platform.
          </p>


          <div className="login-features">

            <div className="login-feature">
              <span>✓</span>
              <p>Easy Resource Booking</p>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <p>Real-Time Availability</p>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <p>Maintenance Management</p>
            </div>

            <div className="login-feature-heading">
              <h2>Built for a smarter campus</h2>

              <p>
                One connected platform to discover facilities,
                manage requests, and keep campus resources organized.
              </p>

              <div className="login-feature-cards">
                <div className="login-feature-card">
                  <span>⚡</span>
                  <div>
                    <strong>Easy Booking</strong>
                    <small>Request resources in a few steps</small>
                  </div>
                </div>

                <div className="login-feature-card">
                  <span>✓</span>
                  <div>
                    <strong>Live Status</strong>
                    <small>Track your booking requests</small>
                  </div>
                </div>

                <div className="login-feature-card">
                  <span>⚙</span>
                  <div>
                    <strong>Smart Maintenance</strong>
                    <small>Keep campus facilities organized</small>
                  </div>
                </div>
              </div>

              <div className="login-trust-note">
                One platform. Better campus experiences.
              </div>
            </div>
          </div>

        </div>

      </div>


      {/* ================= RIGHT LOGIN SECTION ================= */}

      <div className="modern-login-form-section">

        <div className="modern-login-form">

          <div className="login-heading">

            <span className="login-small-title">
              WELCOME BACK
            </span>

            <h2>
              Sign in to your account
            </h2>

            <p>
              Enter your credentials to continue to Smart Campus.
            </p>

          </div>


          {error && (
            <div className="login-error">
              {error}
            </div>
          )}


          <form onSubmit={handleSubmit}>

            <div className="modern-input-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="modern-input-wrapper">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            <div className="modern-input-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="modern-input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            <button
              type="submit"
              className="modern-login-button"
              disabled={loading}
            >

              {loading ? "Signing in..." : "Sign In"}

              {!loading && (
                <span className="login-arrow">
                  →
                </span>
              )}

            </button>

          </form>


          <div className="login-divider">
            <span></span>
            <p>New to Smart Campus?</p>
            <span></span>
          </div>


          <Link
            to="/register"
            className="modern-register-button"
          >
            Create an Account
          </Link>


          <p className="login-footer-text">
            Smart Campus Resource Booking & Maintenance System
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;