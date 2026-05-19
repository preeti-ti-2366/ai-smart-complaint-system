import { useState } from "react";

import ComplaintForm from "../components/ComplaintForm";
import ComplaintList from "../components/ComplaintList";

function Home() {
  const [refresh, setRefresh] = useState(false);

  const handleComplaintAdded = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="home-container">
      <div className="hero-card">
        <h1>AI Smart Complaint Management System</h1>

        <p>
          Register complaints, track complaint status, and get AI-powered
          analysis including urgency detection and department recommendations.
        </p>

        <ComplaintForm onComplaintAdded={handleComplaintAdded} />

        <ComplaintList refresh={refresh} />
      </div>
    </div>
  );
}

export default Home;