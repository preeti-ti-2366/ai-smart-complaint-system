import axios from "axios";

const API =
  "https://ai-complaint-backend-kz28.onrender.com/api/complaints";

const AI_API =
  "https://ai-complaint-backend-kz28.onrender.com/api/ai";


// Get token dynamically
const getAuthConfig = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};


// Add Complaint
export const addComplaint = async (
  complaintData
) => {
  const response = await axios.post(
    API,
    complaintData,
    getAuthConfig()
  );

  return response.data;
};


// Get All Complaints
export const getComplaints = async () => {
  const response = await axios.get(
    API,
    getAuthConfig()
  );

  return response.data;
};


// Update Complaint Status
export const updateComplaintStatus = async (
  id,
  status
) => {
  const response = await axios.put(
    `${API}/${id}`,
    {
      status,
    },
    getAuthConfig()
  );

  return response.data;
};


// Search Complaints By Location
export const searchComplaintsByLocation =
  async (location) => {
    const response = await axios.get(
      `${API}/search?location=${location}`,
      getAuthConfig()
    );

    return response.data;
  };


// AI Complaint Analysis
export const analyzeComplaint = async (
  complaintData
) => {
  const response = await axios.post(
    `${AI_API}/analyze`,
    complaintData
  );

  return response.data;
};