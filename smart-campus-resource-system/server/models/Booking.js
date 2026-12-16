const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
      required: true,
    },
    date: {
      // stored as "YYYY-MM-DD" string for simple, unambiguous comparisons
      type: String,
      required: true,
    },
    startTime: {
      // stored as "HH:mm" 24-hour string, e.g. "10:00"
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "cancelled", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Speeds up the conflict-detection query: "find bookings for this resource on this date".
bookingSchema.index({ resource: 1, date: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
