const Booking = require("../models/Booking");
const Resource = require("../models/Resource");

// Statuses that actually "occupy" a time slot. Rejected/cancelled bookings
// are ignored when checking for conflicts.
const ACTIVE_STATUSES = ["pending", "approved"];

// Converts "HH:mm" to minutes since midnight for easy numeric comparison.
const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// @route POST /api/bookings  (any logged-in user)
const createBooking = async (req, res, next) => {
  try {
    const { resource, date, startTime, endTime, purpose } = req.body;

    // 1. Required-field validation
    if (!resource || !date || !startTime || !endTime || !purpose) {
      return res.status(400).json({ message: "All booking fields are required." });
    }

    const startMin = toMinutes(startTime);
    const endMin = toMinutes(endTime);

    // 2. Start must be before end
    if (startMin >= endMin) {
      return res.status(400).json({ message: "Start time must be before end time." });
    }

    // 3. Resource must exist and not be under maintenance
    const resourceDoc = await Resource.findById(resource);
    if (!resourceDoc) {
      return res.status(404).json({ message: "Resource not found." });
    }
    if (resourceDoc.status === "under_maintenance") {
      return res.status(400).json({ message: "This resource is currently under maintenance and cannot be booked." });
    }

    // 4. BOOKING POLICY — ROLE CHECK
    // Fall back to open access when the subdoc is absent (legacy docs).
    const policy = resourceDoc.bookingPolicy || {};
    const allowedRoles = Array.isArray(policy.allowedRoles) && policy.allowedRoles.length > 0
      ? policy.allowedRoles
      : ["student", "faculty"];   // safe default: same as model default

    const userRole = req.user.role; // always from the auth middleware, never from the request body

    if (!allowedRoles.includes(userRole)) {
      // Build a human-readable list for the error message
      const roleLabels = {
        student: "students",
        faculty: "faculty members",
        admin:   "administrators",
      };
      const readableRoles = allowedRoles
        .map((r) => roleLabels[r] || r)
        .join(" and ");

      return res.status(403).json({
        message: `You are not allowed to book this resource. This resource is restricted to ${readableRoles}.`,
      });
    }

    // 5. BOOKING POLICY — TIME RESTRICTION CHECK
    // The ENTIRE requested slot must fall within the allowed window.
    if (policy.timeRestrictionEnabled && policy.startTime && policy.endTime) {
      const allowedStart = toMinutes(policy.startTime);
      const allowedEnd   = toMinutes(policy.endTime);

      if (startMin < allowedStart || endMin > allowedEnd) {
        // Format policy times as "HH:MM AM/PM" for the error message
        const fmt = (t) => {
          const [h, m] = t.split(":").map(Number);
          const suffix = h >= 12 ? "PM" : "AM";
          const hour12 = h % 12 || 12;
          return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
        };
        return res.status(403).json({
          message: `This resource can only be booked between ${fmt(policy.startTime)} and ${fmt(policy.endTime)}.`,
        });
      }
    }

    // 6. SERVER-SIDE CONFLICT DETECTION (the core requirement).
    // Fetch all active bookings for this resource on this date, then check
    // for time overlap in JS. Two ranges overlap when:
    //   existing.start < new.end  AND  existing.end > new.start
    const sameDayBookings = await Booking.find({
      resource,
      date,
      status: { $in: ACTIVE_STATUSES },
    });

    const hasConflict = sameDayBookings.some((b) => {
      const existingStart = toMinutes(b.startTime);
      const existingEnd = toMinutes(b.endTime);
      return existingStart < endMin && existingEnd > startMin;
    });

    if (hasConflict) {
      return res.status(409).json({
        message: "This resource is already booked for an overlapping time slot.",
      });
    }

    // 7. Create the booking. The user comes from the auth middleware
    // (req.user), never from the request body - this stops a user from
    // creating a booking "as" someone else.
    const booking = await Booking.create({
      user: req.user._id,
      resource,
      date,
      startTime,
      endTime,
      purpose,
    });

    const populated = await booking.populate("resource", "name type location");
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/bookings
// Students/faculty see only their own bookings. Admins can pass ?all=true
// to see everything (also reachable via /api/admin/bookings).
const getBookings = async (req, res, next) => {
  try {
    const { status, all } = req.query;
    const query = {};

    if (req.user.role !== "admin" || all !== "true") {
      query.user = req.user._id;
    }
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate("resource", "name type location status")
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/bookings/:id
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("resource", "name type location status")
      .populate("user", "name email role");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }

    // A regular user can only view their own booking; admin can view any.
    if (req.user.role !== "admin" && booking.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view this booking." });
    }

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/bookings/:id
// Used by the owner to cancel their own eligible booking, or by an admin
// to change status (approve/reject/cancel). Fine-grained admin status
// changes also live at PUT /api/admin/bookings/:id/status.
const updateBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }

    const isOwner = booking.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not authorized to modify this booking." });
    }

    const { status } = req.body;

    if (isOwner && !isAdmin) {
      // A regular user may only cancel, and only while it's still pending/approved.
      if (status !== "cancelled") {
        return res.status(403).json({ message: "You can only cancel your own bookings." });
      }
      if (!["pending", "approved"].includes(booking.status)) {
        return res.status(400).json({ message: "This booking can no longer be cancelled." });
      }
    }

    if (status) booking.status = status;
    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/bookings/:id  (admin only, hard delete)
const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }
    await booking.deleteOne();
    res.status(200).json({ message: "Booking deleted." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};
