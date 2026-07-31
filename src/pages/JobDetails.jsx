import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs.json";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return (
      <div className="details">
        <h2>Job Not Found</h2>
        <button onClick={() => navigate("/jobs")}>
          Back to Jobs
        </button>
      </div>
    );
  }

  const applyJob = () => {
    alert("Application Submitted Successfully!");
    navigate("/jobs");
  };

  return (
    <>
      <div className="navbar">
        QuickHire Job Portal
      </div>

      <div className="details">
        <h1>{job.title}</h1>

        <h2>{job.company}</h2>

        <p><strong>Salary:</strong> {job.salary}</p>

        <p><strong>Location:</strong> {job.location}</p>

        <p><strong>Job Type:</strong> {job.type}</p>

        <p><strong>Description:</strong></p>

        <p>{job.description}</p>

        <br />

        <button onClick={applyJob}>
          Apply Now
        </button>

        <button onClick={() => navigate("/jobs")}>
          Back
        </button>
      </div>

      <div className="footer">
        © 2026 QuickHire. All Rights Reserved.
      </div>
    </>
  );
}

export default JobDetails;