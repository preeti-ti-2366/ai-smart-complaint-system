const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  addComplaint,
  getComplaints,
  updateComplaintStatus,
  searchComplaintByLocation,
} = require("../controllers/complaintController");


// Add Complaint
router.post("/", authMiddleware, addComplaint);


// Get All Complaints
router.get("/", authMiddleware, getComplaints);


// Search Complaint By Location
router.get(
  "/search",
  authMiddleware,
  searchComplaintByLocation
);


// Update Complaint Status
router.put(
  "/:id",
  authMiddleware,
  updateComplaintStatus
);


module.exports = router;