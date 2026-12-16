const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getAllBookings,
  updateBookingStatus,
  getDashboardStats,
  getAnalytics,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

// Every admin route requires login AND the admin role.
router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.get("/bookings", getAllBookings);
router.put("/bookings/:id/status", updateBookingStatus);
router.get("/stats", getDashboardStats);
router.get("/analytics", getAnalytics);

module.exports = router;
