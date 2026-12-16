
const express = require("express");
const router = express.Router();

const {
  createTicket,
  getMyTickets,
  getAllTickets,
  updateTicket,
} = require("../controllers/supportController");

const { protect, authorize } = require("../middleware/auth");

// All support routes require authentication.
router.use(protect);

// Signed-in user routes.
router.post("/", createTicket);
router.get("/mine", getMyTickets);

// Administrator-only routes.
router.get("/", authorize("admin"), getAllTickets);
router.patch("/:id", authorize("admin"), updateTicket);

module.exports = router;
