const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Resource name is required"],
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        "Projector",
        "Computer Lab",
        "Seminar Hall",
        "Conference Room",
        "Lab Equipment",
        "Sports Facility",
        "Study Room",
        "Event Equipment",
      ],
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    capacity: {
      type: Number,
      default: 0, // 0 = not applicable (e.g. a single projector)
    },
    image: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["available", "under_maintenance"],
      default: "available",
    },

    // ── BOOKING POLICY ──────────────────────────────────────
    // Controls who can book this resource and during which hours.
    // Existing documents without this field default to open access
    // (student + faculty, no time restriction) so nothing breaks.
    bookingPolicy: {
      allowedRoles: {
        type: [String],
        enum: ["student", "faculty", "admin"],
        default: ["student", "faculty"],
      },
      timeRestrictionEnabled: {
        type: Boolean,
        default: false,
      },
      // "HH:mm" strings, only meaningful when timeRestrictionEnabled=true
      startTime: {
        type: String,
        default: "",
      },
      endTime: {
        type: String,
        default: "",
      },
    },
  },
  { timestamps: true }
);

// Text index -> enables $text search on name (search feature).
resourceSchema.index({ name: "text" });
// Compound index -> speeds up the common filter-by-type-and-location query.
resourceSchema.index({ type: 1, location: 1 });

module.exports = mongoose.model("Resource", resourceSchema);
