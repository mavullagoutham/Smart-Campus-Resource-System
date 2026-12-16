const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
  {
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
      required: true,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: String, // "YYYY-MM-DD"
      required: true,
    },
    expectedReturnDate: {
      type: String, // "YYYY-MM-DD"
      required: true,
    },
    status: {
      type: String,
      enum: ["ongoing", "resolved"],
      default: "ongoing",
    },
  },
  { timestamps: true }
);

maintenanceSchema.index({ resource: 1, status: 1 });

module.exports = mongoose.model("Maintenance", maintenanceSchema);
