// Run with: npm run seed
// Creates one admin account (since admins can't self-register) and a
// handful of sample resources, so you have data to demo immediately.
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");
const Resource = require("../models/Resource");

dotenv.config();

const run = async () => {
  await connectDB();

  const adminEmail = "admin@campus.edu";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;
    if (!adminPassword) {
      throw new Error("Set SEED_ADMIN_PASSWORD in server/.env before seeding.");
    }

    await User.create({
      name: "System Admin",
      email: adminEmail,
      password: adminPassword,
      role: "admin",
    });
    console.log(`Admin created -> email: ${adminEmail}`);
  } else {
    console.log("Admin already exists, skipping.");
  }

  const resourceCount = await Resource.countDocuments();
  if (resourceCount === 0) {
    await Resource.insertMany([
      {
        name: "Main Auditorium Projector",
        type: "Projector",
        location: "Main Block",
        description: "HD projector for seminars and events.",
        capacity: 0,
        status: "available",
      },
      {
        name: "Computer Lab 1",
        type: "Computer Lab",
        location: "CSE Block",
        description: "30-seat lab with programming tools installed.",
        capacity: 30,
        status: "available",
      },
      {
        name: "Seminar Hall A",
        type: "Seminar Hall",
        location: "Admin Block",
        description: "Seats up to 150, has AV equipment.",
        capacity: 150,
        status: "available",
      },
      {
        name: "Basketball Court",
        type: "Sports Facility",
        location: "Sports Complex",
        description: "Outdoor basketball court.",
        capacity: 0,
        status: "available",
      },
    ]);
    console.log("Sample resources created.");
  } else {
    console.log("Resources already exist, skipping.");
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
