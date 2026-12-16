const User = require("../models/User");
const Resource = require("../models/Resource");
const Booking = require("../models/Booking");

// @route GET /api/admin/users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/bookings
const getAllBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};

    const bookings = await Booking.find(query)
      .populate("resource", "name type location")
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/admin/bookings/:id/status
// Dedicated endpoint for admin approve/reject/cancel actions.
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "approved", "rejected", "cancelled", "completed"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/stats
// Simple counts for the admin dashboard cards.
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalResources,
      availableResources,
      underMaintenance,
      totalBookings,
      pendingBookings,
      approvedBookings,
      rejectedBookings,
    ] = await Promise.all([
      User.countDocuments(),
      Resource.countDocuments(),
      Resource.countDocuments({ status: "available" }),
      Resource.countDocuments({ status: "under_maintenance" }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "approved" }),
      Booking.countDocuments({ status: "rejected" }),
    ]);

    const recentBookings = await Booking.find()
      .populate("resource", "name")
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalUsers,
      totalResources,
      availableResources,
      underMaintenance,
      totalBookings,
      pendingBookings,
      approvedBookings,
      rejectedBookings,
      recentBookings,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/analytics
// Demonstrates MongoDB aggregation: $group, $sort, $lookup.
const getAnalytics = async (req, res, next) => {
  try {
    // Most booked resources: group bookings by resource, count them,
    // sort descending, then $lookup the resource's name/type.
    const mostBookedResources = await Booking.aggregate([
      { $group: { _id: "$resource", bookingCount: { $sum: 1 } } },
      { $sort: { bookingCount: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "resources", // MongoDB collection name (lowercase, pluralized)
          localField: "_id",
          foreignField: "_id",
          as: "resourceInfo",
        },
      },
      { $unwind: "$resourceInfo" },
      {
        $project: {
          _id: 0,
          resourceId: "$resourceInfo._id",
          name: "$resourceInfo.name",
          type: "$resourceInfo.type",
          bookingCount: 1,
        },
      },
    ]);

    // Booking status counts (for a pie/bar chart on the analytics page).
    const statusCounts = await Booking.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Bookings per resource type (broader usage picture).
    const bookingsByResourceType = await Booking.aggregate([
      {
        $lookup: {
          from: "resources",
          localField: "resource",
          foreignField: "_id",
          as: "resourceInfo",
        },
      },
      { $unwind: "$resourceInfo" },
      { $group: { _id: "$resourceInfo.type", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({ mostBookedResources, statusCounts, bookingsByResourceType });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getAllBookings,
  updateBookingStatus,
  getDashboardStats,
  getAnalytics,
};
