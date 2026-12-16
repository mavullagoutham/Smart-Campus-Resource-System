import { useState } from "react";

// ── Tiny helper: "HH:mm" → "HH:MM AM/PM" ─────────────────────────────────
const fmt12 = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12    = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
};

// ─────────────────────────────────────────────────────────────────────────────
// BookingForm
//
// Props:
//   onSubmit(formData)  – called when the form passes all client-side checks
//   submitting          – boolean, disables the submit button while in flight
//   policy              – optional bookingPolicy object from the resource:
//                           { timeRestrictionEnabled, startTime, endTime }
//                         Used only to display a hint; the backend is the
//                         final authority.
// ─────────────────────────────────────────────────────────────────────────────
const BookingForm = ({ onSubmit, submitting, policy }) => {
  const getToday = () => {
    const d   = new Date();
    const yr  = d.getFullYear();
    const mo  = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${yr}-${mo}-${day}`;
  };

  const [form, setForm] = useState({
    date: "", startTime: "", endTime: "", purpose: "",
  });
  const [validationError, setValidationError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setValidationError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    if (!form.date || !form.startTime || !form.endTime || !form.purpose.trim()) {
      setValidationError("Please complete all booking fields.");
      return;
    }
    if (form.endTime <= form.startTime) {
      setValidationError("End time must be later than the start time.");
      return;
    }

    onSubmit({ ...form, purpose: form.purpose.trim() });
  };

  const calculateDuration = () => {
    if (!form.startTime || !form.endTime) return "";
    const [sh, sm] = form.startTime.split(":").map(Number);
    const [eh, em] = form.endTime.split(":").map(Number);
    const diff     = (eh * 60 + em) - (sh * 60 + sm);
    if (diff <= 0) return "";
    const hrs  = Math.floor(diff / 60);
    const mins = diff % 60;
    if (hrs === 0) return `${mins} minutes`;
    if (mins === 0) return `${hrs} hour${hrs > 1 ? "s" : ""}`;
    return `${hrs}h ${mins}m`;
  };

  // Derive the time-restriction hint from the policy prop
  const showTimeHint =
    policy?.timeRestrictionEnabled && policy.startTime && policy.endTime;

  return (
    <form className="modern-booking-form" onSubmit={handleSubmit}>

      {validationError && (
        <div className="booking-validation-error">⚠️ {validationError}</div>
      )}

      {/* ── DATE ─────────────────────────────────────────── */}
      <div className="booking-form-group">
        <label htmlFor="booking-date">
          Booking Date <span>*</span>
        </label>
        <div className="booking-input-wrapper">
          <span>📅</span>
          <input
            id="booking-date"
            type="date"
            name="date"
            value={form.date}
            min={getToday()}
            onChange={handleChange}
            required
          />
        </div>
        <small>Select the date on which you need the resource.</small>
      </div>

      {/* ── TIME ─────────────────────────────────────────── */}
      <div className="booking-time-grid">
        <div className="booking-form-group">
          <label htmlFor="booking-start">
            Start Time <span>*</span>
          </label>
          <div className="booking-input-wrapper">
            <span>🕐</span>
            <input
              id="booking-start"
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="booking-form-group">
          <label htmlFor="booking-end">
            End Time <span>*</span>
          </label>
          <div className="booking-input-wrapper">
            <span>🕐</span>
            <input
              id="booking-end"
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      {/* ── TIME RESTRICTION HINT (new) ──────────────────── */}
      {showTimeHint && (
        <div className="booking-time-policy-hint">
          <span className="booking-time-hint-icon">🕐</span>
          <div>
            <strong>Allowed booking hours</strong>
            <p>
              This resource can only be booked between{" "}
              <strong>{fmt12(policy.startTime)}</strong> and{" "}
              <strong>{fmt12(policy.endTime)}</strong>.
              Your booking must fall entirely within this window.
            </p>
          </div>
        </div>
      )}

      {/* ── DURATION DISPLAY ─────────────────────────────── */}
      {calculateDuration() && (
        <div className="booking-duration">
          <span>⏱️</span>
          <div>
            <small>Booking Duration</small>
            <strong>{calculateDuration()}</strong>
          </div>
        </div>
      )}

      {/* ── PURPOSE ──────────────────────────────────────── */}
      <div className="booking-form-group">
        <label htmlFor="booking-purpose">
          Purpose <span>*</span>
        </label>
        <textarea
          id="booking-purpose"
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          placeholder="e.g. Department seminar on Artificial Intelligence"
          rows="5"
          maxLength="500"
          required
        />
        <div className="booking-character-count">
          {form.purpose.length}/500 characters
        </div>
      </div>

      {/* ── SUBMIT ───────────────────────────────────────── */}
      <div className="booking-submit-section">
        <div>
          <strong>Ready to submit?</strong>
          <p>Your request will be sent to the administrator for approval.</p>
        </div>
        <button
          type="submit"
          className="booking-submit-btn"
          disabled={submitting}
        >
          {submitting ? (
            <><span className="booking-button-spinner" /> Submitting…</>
          ) : (
            <>📅 Submit Booking Request</>
          )}
        </button>
      </div>

    </form>
  );
};

export default BookingForm;
