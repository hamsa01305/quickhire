import { useNavigate } from "react-router-dom";

function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <div className="job-card">
      <h2>{job.title}</h2>
      <h3>{job.company}</h3>

      <p><strong>Salary:</strong> {job.salary}</p>

      <p><strong>Location:</strong> {job.location}</p>

      <button onClick={() => navigate(`/jobs/${job.id}`)}>
        View Details
      </button>
    </div>
  );
}

export default JobCard;