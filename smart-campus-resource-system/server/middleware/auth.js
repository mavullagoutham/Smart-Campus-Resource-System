const jwt = require("jsonwebtoken");
const User = require("../models/User");

// protect: verifies the JWT stored in the httpOnly cookie and attaches
// the real user document (fetched fresh from MongoDB) to req.user.
// We NEVER trust a role sent by the frontend - only what's in the DB.
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not authenticated. Please log in." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User no longer exists." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired session." });
  }
};

// authorize(...roles): use after `protect` to restrict a route to specific roles.
// Example: router.post('/', protect, authorize('admin'), createResource)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Not authorized for this action." });
    }
    next();
  };
};

module.exports = { protect, authorize };
