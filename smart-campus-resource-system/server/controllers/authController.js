const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// Cookie options reused by login/register/logout so behavior stays consistent.
const cookieOptions = {
  httpOnly: true, // JS on the page can't read this cookie -> protects against XSS token theft
  secure: process.env.NODE_ENV === "production", // HTTPS only in production
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// @route POST /api/auth/register
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered." });
    }

    // Only allow "student" or "faculty" to self-register.
    // Admin accounts should be created directly in the database / seed script,
    // never through a public endpoint - this is what "never trust the frontend
    // for role" means in practice.
    const allowedRole = role === "faculty" ? "faculty" : "student";

    const user = await User.create({ name, email, password, role: allowedRole });

    const token = generateToken(user._id, user.role);
    res.cookie("token", token, cookieOptions);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/login
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    // .select("+password") because the schema marks password as select:false
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = generateToken(user._id, user.role);
    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/logout
const logoutUser = (req, res) => {
  res.clearCookie("token", { ...cookieOptions, maxAge: 0 });
  res.status(200).json({ message: "Logged out successfully." });
};

// @route GET /api/auth/me  (protected)
const getMe = async (req, res) => {
  // req.user was attached by the `protect` middleware
  res.status(200).json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
};

module.exports = { registerUser, loginUser, logoutUser, getMe };
