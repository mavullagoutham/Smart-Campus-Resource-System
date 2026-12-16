const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const { errorHandler, notFound } = require("./middleware/errorHandler");

dotenv.config();
connectDB();

const app = express();

// --- Core middleware ---
app.use(express.json()); // parses JSON request bodies (req.body)
app.use(express.urlencoded({ extended: true })); // parses form data
app.use(cookieParser()); // lets us read the JWT cookie on req.cookies
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // required so the browser sends/receives cookies
  })
);

// --- Routes (added in later stages) ---
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/maintenance", require("./routes/maintenanceRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/support", require("./routes/supportRoutes"));

// --- Error handling (must be last) ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
