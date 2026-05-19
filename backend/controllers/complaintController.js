const Complaint = require("../models/Complaint");


// Add Complaint
const addComplaint = async (req, res) => {
  try {
    const { name, email, title, description, category, location } = req.body;

    // Validation
    if (
      !name ||
      !email ||
      !title ||
      !description ||
      !category ||
      !location
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const complaint = new Complaint({
      name,
      email,
      title,
      description,
      category,
      location,
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint stored successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


// Get All Complaints
const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


// Update Complaint Status
const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      message: "Complaint status updated",
      updatedComplaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


// Search Complaint By Location
const searchComplaintByLocation = async (req, res) => {
  try {
    const { location } = req.query;

    const complaints = await Complaint.find({
      location: {
        $regex: location,
        $options: "i",
      },
    });

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


module.exports = {
  addComplaint,
  getComplaints,
  updateComplaintStatus,
  searchComplaintByLocation,
};