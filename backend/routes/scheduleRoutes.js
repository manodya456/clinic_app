const express = require("express");
const router = express.Router();

const {
  createSchedule,
  getMySchedule,
  getDoctorSchedule
} = require("../controllers/scheduleController");

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");

// Doctor create schedule
router.post("/", protect, authorizeRoles("doctor"), createSchedule);

// Doctor view own
router.get("/my", protect, authorizeRoles("doctor"), getMySchedule);

// Patient view doctor schedule
router.get("/:doctorId", protect, getDoctorSchedule);

module.exports = router;