const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");
const { getUserProfile } = require("../controllers/authController");

router.get("/me", protect, getUserProfile);

const { getAllUsers } = require("../controllers/authController");


router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

const { getDoctors } = require("../controllers/authController");

router.get("/doctors", protect, getDoctors);