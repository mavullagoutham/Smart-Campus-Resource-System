
const SupportTicket = require("../models/SupportTicket");

const categories = [
  "booking",
  "resource",
  "maintenance",
  "account",
  "technical",
  "other",
];

// Submit a support request.
const createTicket = async (req, res, next) => {
  try {
    const { category, subject, message } = req.body;

    if (
      !categories.includes(category) ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        message: "Please provide a valid category, subject, and message.",
      });
    }

    if (subject.trim().length > 120 || message.trim().length > 2000) {
      return res.status(400).json({
        message: "Subject or message exceeds the allowed length.",
      });
    }

    const ticket = await SupportTicket.create({
      user: req.user._id,
      category,
      subject: subject.trim(),
      message: message.trim(),
    });

    res.status(201).json({
      message: "Your support request has been submitted.",
      ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Get the signed-in user's own support requests.
const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ tickets });
  } catch (error) {
    next(error);
  }
};

// Admin: list all support requests.
const getAllTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 })
      .lean();

    res.json({ tickets });
  } catch (error) {
    next(error);
  }
};

// Admin: update ticket status and optional response.
const updateTicket = async (req, res, next) => {
  try {
    const { status, adminResponse } = req.body;
    const allowedStatuses = ["open", "in-progress", "resolved", "closed"];

    if (status !== undefined && !allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid support status." });
    }

    if (
      adminResponse !== undefined &&
      (typeof adminResponse !== "string" ||
        adminResponse.trim().length > 2000)
    ) {
      return res.status(400).json({
        message: "The response must be text with at most 2000 characters.",
      });
    }

    const updates = {};

    if (status !== undefined) updates.status = status;
    if (adminResponse !== undefined) {
      updates.adminResponse = adminResponse.trim();
    }

    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("user", "name email role");

    if (!ticket) {
      return res.status(404).json({ message: "Support request not found." });
    }

    res.json({
      message: "Support request updated.",
      ticket,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid support request ID." });
    }

    next(error);
  }
};

module.exports = {
  createTicket,
  getMyTickets,
  getAllTickets,
  updateTicket,
};
