const express = require("express");
const router = express.Router();

const {
  createPrescription,
  getMyPrescriptions,
  getAllPrescriptions
} = require("../controllers/prescriptionController");

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");

// Doctor create
router.post("/", protect, authorizeRoles("doctor"), createPrescription);

// Patient view
router.get("/my", protect, authorizeRoles("patient"), getMyPrescriptions);

// Pharmacist / Admin
router.get("/", protect, authorizeRoles("pharmacist", "admin"), getAllPrescriptions);

module.exports = router;