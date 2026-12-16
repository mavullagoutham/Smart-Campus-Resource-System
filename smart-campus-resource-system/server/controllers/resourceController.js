const Resource = require("../models/Resource");

// ── Booking-policy validation helper ───────────────────────────────────────
// Returns an error string on failure, or null if valid.
const VALID_ROLES = ["student", "faculty", "admin"];

const validateBookingPolicy = (policy) => {
  if (!policy) return null;

  const { allowedRoles, timeRestrictionEnabled, startTime, endTime } = policy;

  // allowedRoles must be a non-empty array of valid values
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    return "Booking policy must allow at least one role.";
  }
  const invalidRole = allowedRoles.find((r) => !VALID_ROLES.includes(r));
  if (invalidRole) {
    return `Invalid role in booking policy: "${invalidRole}".`;
  }

  // Time restriction consistency
  if (timeRestrictionEnabled) {
    if (!startTime || !endTime) {
      return "Start time and end time are required when time restriction is enabled.";
    }
    const toMin = (t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };
    if (toMin(endTime) <= toMin(startTime)) {
      return "Policy end time must be later than start time.";
    }
  }

  return null;
};

// @route GET /api/resources
// Supports: ?search=projector&type=Projector&location=CSE&status=available
// Demonstrates find(), sort(), and a MongoDB text index for search.
const getResources = async (req, res, next) => {
  try {
    const { search, type, location, status } = req.query;
    const query = {};

    if (search && search.trim()) {
      // Partial, case-insensitive name search.
      // Example: "sem" matches "Seminar Hall A" and "CSE Seminar Hall".
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&");
      query.name = { $regex: escapedSearch, $options: "i" };
    }
    if (type) query.type = type;
    if (location) query.location = { $regex: location, $options: "i" };
    if (status) query.status = status;

    const resources = await Resource.find(query).sort({ createdAt: -1 });

    res.status(200).json(resources);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/resources/:id
const getResourceById = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found." });
    }
    res.status(200).json(resource);
  } catch (error) {
    next(error);
  }
};

// @route POST /api/resources  (admin only)
const createResource = async (req, res, next) => {
  try {
    const { name, type, location, description, capacity, image, bookingPolicy } = req.body;

    if (!name || !type || !location) {
      return res.status(400).json({ message: "Name, type and location are required." });
    }

    // Validate bookingPolicy if provided
    if (bookingPolicy) {
      const policyError = validateBookingPolicy(bookingPolicy);
      if (policyError) return res.status(400).json({ message: policyError });
    }

    const resource = await Resource.create({
      name,
      type,
      location,
      description,
      capacity,
      image,
      ...(bookingPolicy && { bookingPolicy }),
    });

    res.status(201).json(resource);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/resources/:id  (admin only)
const updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found." });
    }

    const fields = ["name", "type", "location", "description", "capacity", "image", "status"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) resource[field] = req.body[field];
    });

    // Handle bookingPolicy as a whole subdocument replacement.
    // We must call markModified() because Mongoose does not auto-detect
    // changes when an embedded subdocument is replaced via direct assignment.
    if (req.body.bookingPolicy !== undefined) {
      const policyError = validateBookingPolicy(req.body.bookingPolicy);
      if (policyError) return res.status(400).json({ message: policyError });

      // Assign each field individually so the Mixed-type path change is tracked
      resource.bookingPolicy.allowedRoles           = req.body.bookingPolicy.allowedRoles;
      resource.bookingPolicy.timeRestrictionEnabled = req.body.bookingPolicy.timeRestrictionEnabled;
      resource.bookingPolicy.startTime              = req.body.bookingPolicy.startTime  ?? "";
      resource.bookingPolicy.endTime                = req.body.bookingPolicy.endTime    ?? "";
      resource.markModified("bookingPolicy");
    }

    const updated = await resource.save();
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/resources/:id  (admin only)
const deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found." });
    }
    await resource.deleteOne();
    res.status(200).json({ message: "Resource deleted." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
};
