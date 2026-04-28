const express = require("express");
const router = express.Router();

const {
  createFeedback,
  getAllFeedback,
  createTicket,
  getAllTickets,
  updateTicketStatus
} = require("../controllers/feedbackController");

const { protect, authorizeRoles } = require("../middlewear/authMiddlewear");

// Feedback
router.post("/feedback", protect, createFeedback);
router.get("/feedback", protect, authorizeRoles("admin"), getAllFeedback);

// Tickets
router.post("/tickets", protect, createTicket);
router.get("/tickets", protect, authorizeRoles("admin"), getAllTickets);
router.put("/tickets/:id", protect, authorizeRoles("admin"), updateTicketStatus);

module.exports = router;