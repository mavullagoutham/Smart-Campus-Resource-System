const jwt = require("jsonwebtoken");

// Signs a JWT containing the user's id and role.
// Kept separate so the same logic is reused by register/login controllers.
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
