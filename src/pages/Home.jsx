import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div className="navbar">
        QuickHire Job Portal
      </div>

      <div className="home">
        <h1>Find Your Dream Job Today</h1>

        <input
          type="text"
          placeholder="Search for a job..."
        />

        <br />
        <br />

        <button onClick={() => navigate("/jobs")}>
          Browse All Jobs
        </button>
      </div>

      <div className="footer">
        © 2026 QuickHire. All Rights Reserved.
      </div>
    </>
  );
}

export default Home;