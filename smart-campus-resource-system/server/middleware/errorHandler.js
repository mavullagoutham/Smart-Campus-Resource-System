// Catches errors thrown/passed via next(err) anywhere in the app
// and returns a consistent JSON shape instead of leaking stack traces.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format." });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Duplicate key (e.g. email already registered)
  if (err.code === 11000) {
    return res.status(400).json({ message: "Duplicate field value entered." });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || "Server error.",
  });
};

// 404 handler for unknown routes
const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

module.exports = { errorHandler, notFound };
