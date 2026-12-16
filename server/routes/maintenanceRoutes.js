const express = require("express");
const router = express.Router();
const {
  getMaintenanceRecords,
  createMaintenanceRecord,
  updateMaintenanceRecord,
  deleteMaintenanceRecord,
} = require("../controllers/maintenanceController");
const { protect, authorize } = require("../middleware/auth");

// Every maintenance route is admin-only.
router.use(protect, authorize("admin"));

router.get("/", getMaintenanceRecords);
router.post("/", createMaintenanceRecord);
router.put("/:id", updateMaintenanceRecord);
router.delete("/:id", deleteMaintenanceRecord);

module.exports = router;
