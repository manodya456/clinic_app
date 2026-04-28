const express = require("express");
const router = express.Router();

const {
  createEMR,
  getPatientEMR,
  getAllEMR
} = require("../controllers/emrController");

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");

// Doctor creates EMR
router.post("/", protect, authorizeRoles("doctor"), createEMR);

// Patient / Doctor view patient records
router.get("/:patientId", protect, getPatientEMR);

// Admin view all
router.get("/", protect, authorizeRoles("admin"), getAllEMR);

module.exports = router;