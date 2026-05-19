import { useEffect, useState } from "react";

import {
  getComplaints,
  updateComplaintStatus,
  searchComplaintsByLocation,
  analyzeComplaint,
} from "../services/complaintService";

function ComplaintList({ refresh }) {
  const [complaints, setComplaints] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchLocation, setSearchLocation] =
    useState("");

  const [aiResults, setAiResults] = useState({});

  useEffect(() => {
    fetchComplaints();
  }, [refresh]);

  const fetchComplaints = async () => {
    try {
      const data = await getComplaints();

      setComplaints(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateComplaintStatus(id, status);

      fetchComplaints();
    } catch (error) {
      console.log(error);

      alert("Failed to update status");
    }
  };

  const handleSearch = async () => {
    try {
      if (!searchLocation.trim()) {
        fetchComplaints();
        return;
      }

      const data =
        await searchComplaintsByLocation(
          searchLocation
        );

      setComplaints(data);
    } catch (error) {
      console.log(error);

      alert("Search failed");
    }
  };

  const handleAIAnalysis = async (complaint) => {
    try {
      const data = await analyzeComplaint({
        category: complaint.category,
        description: complaint.description,
      });

      setAiResults((prev) => ({
        ...prev,
        [complaint._id]: data.analysis,
      }));
    } catch (error) {
      console.log(error);

      alert("AI Analysis failed");
    }
  };

  return (
    <div className="list-container">
      <h2>All Complaints</h2>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search by location..."
          value={searchLocation}
          onChange={(e) =>
            setSearchLocation(e.target.value)
          }
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        <div className="complaint-grid">
          {complaints.map((complaint) => (
            <div className="complaint-card" key={complaint._id}>
              <h3>{complaint.title}</h3>

              <p>
                <strong>Name:</strong> {complaint.name}
              </p>

              <p>
                <strong>Email:</strong> {complaint.email}
              </p>

              <p>
                <strong>Category:</strong> {complaint.category}
              </p>

              <p>
                <strong>Location:</strong> {complaint.location}
              </p>

              <p>
                <strong>Description:</strong> {complaint.description}
              </p>

              <div className="status-row">
                <span className="status-badge">
                  {complaint.status}
                </span>
              </div>

              <div className="update-section">
                <select
                  value={complaint.status}
                  onChange={(e) =>
                    handleStatusChange(
                      complaint._id,
                      e.target.value
                    )
                  }
                >
                  <option value="Pending">Pending</option>

                  <option value="In Progress">
                    In Progress
                  </option>

                  <option value="Resolved">
                    Resolved
                  </option>
                </select>
              </div>

              <button
                className="ai-btn"
                onClick={() =>
                  handleAIAnalysis(complaint)
                }
              >
                Analyze with AI
              </button>

              {aiResults[complaint._id] && (
                <div className="ai-result">
                  <h4>AI Analysis</h4>

                  <pre>
                    {aiResults[complaint._id]}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ComplaintList;