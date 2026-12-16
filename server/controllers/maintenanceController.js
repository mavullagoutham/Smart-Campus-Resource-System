const Maintenance = require("../models/Maintenance");
const Resource = require("../models/Resource");

// @route GET /api/maintenance  (admin only)
const getMaintenanceRecords = async (req, res, next) => {
  try {
    const records = await Maintenance.find()
      .populate("resource", "name type location status")
      .sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    next(error);
  }
};

// @route POST /api/maintenance  (admin only)
// Creates a maintenance record AND flips the resource's status so it
// immediately becomes un-bookable.
const createMaintenanceRecord = async (req, res, next) => {
  try {
    const { resource, reason, startDate, expectedReturnDate } = req.body;

    if (!resource || !reason || !startDate || !expectedReturnDate) {
      return res.status(400).json({ message: "All maintenance fields are required." });
    }

    const resourceDoc = await Resource.findById(resource);
    if (!resourceDoc) {
      return res.status(404).json({ message: "Resource not found." });
    }

    const record = await Maintenance.create({ resource, reason, startDate, expectedReturnDate });

    resourceDoc.status = "under_maintenance";
    await resourceDoc.save();

    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/maintenance/:id  (admin only)
// Also used to "resolve" maintenance, which returns the resource to available.
const updateMaintenanceRecord = async (req, res, next) => {
  try {
    const record = await Maintenance.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ message: "Maintenance record not found." });
    }

    const fields = ["reason", "startDate", "expectedReturnDate", "status"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) record[field] = req.body[field];
    });

    await record.save();

    // If the admin marks this record "resolved", make the resource bookable again.
    if (record.status === "resolved") {
      await Resource.findByIdAndUpdate(record.resource, { status: "available" });
    }

    res.status(200).json(record);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/maintenance/:id  (admin only)
const deleteMaintenanceRecord = async (req, res, next) => {
  try {
    const record = await Maintenance.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ message: "Maintenance record not found." });
    }
    await record.deleteOne();
    res.status(200).json({ message: "Maintenance record deleted." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMaintenanceRecords,
  createMaintenanceRecord,
  updateMaintenanceRecord,
  deleteMaintenanceRecord,
};
