import { useState } from "react";
import jobs from "../data/jobs.json";
import JobCard from "../components/JobCard";

function JobList() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      job.type === filter ||
      job.location === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="home">
      <h1>Available Jobs</h1>

      <input
        type="text"
        placeholder="Search by job title or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <button onClick={() => setFilter("All")}>All Jobs</button>{" "}
      <button onClick={() => setFilter("Remote")}>Remote</button>{" "}
      <button onClick={() => setFilter("Full-Time")}>Full-Time</button>

      <br />
      <br />

      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))
      ) : (
        <h3>No jobs found.</h3>
      )}
    </div>
  );
}

export default JobList;