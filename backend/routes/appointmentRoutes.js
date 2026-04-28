const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  cancelAppointment
} = require("../controllers/appointmentController");

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");

// Patient
router.post("/", protect, authorizeRoles("patient"), createAppointment);
router.get("/my", protect, authorizeRoles("patient"), getMyAppointments);

// Admin / Doctor
router.get("/", protect, authorizeRoles("admin", "doctor"), getAllAppointments);
router.put("/:id", protect, authorizeRoles("admin", "doctor"), updateAppointmentStatus);

// Cancel (MUST be before export)
router.put("/cancel/:id", protect, authorizeRoles("patient"), cancelAppointment);

module.exports = router;