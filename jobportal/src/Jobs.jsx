import React, { useEffect, useState } from "react";
import axios from "axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/jobs/get");
        setJobs(res.data.getjob);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="top">
        <input
          type="search"
          placeholder="Search by title, company, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </div>

      <div className="jobs-container">
        <h1 className="jobs-heading">Available Jobs</h1>

        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div className="job-card" key={job._id}>
                <h2>{job.title}</h2>

                <p>
                  <strong>Company:</strong> {job.company}
                </p>

                <p>
                  <strong>Location:</strong> {job.location}
                </p>

                <p>
                  <strong>Salary:</strong> ₹{job.salary}
                </p>

                <p>
                  <strong>Experience:</strong> {job.experience}
                </p>

                <p>{job.description}</p>

                <button className="apply-btn">Apply Now</button>
              </div>
            ))
          ) : (
            <p>No matching jobs found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
