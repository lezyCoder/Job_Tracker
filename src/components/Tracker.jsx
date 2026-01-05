import { useState } from "react";
import JobList from "./JobList";

const Tracker = () => {
  const [job, setJob] = useState({
    name: "",
    location: "",
    stage: "",
    role: "",
  });

  const [jobsList, setJobsList] = useState([]);
  const [isEditing, setEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const handlesubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      !job.name.trim() ||
      !job.role.trim() ||
      !job.location.trim() ||
      !job.stage
    ) {
      alert("Please fill all fields");
      return;
    }
    if (isEditing && editingIndex !== null) {
      const editedJob = jobsList.map((item, id) => {
        if (editingIndex === id) {
          return job;
        } else {
          return item;
        }
      });
      setJobsList(editedJob);
    } else {
      // setting into the joblist array
      setJobsList((prev) => [...prev, job]);
    }

    // after editing operation
    setEditing(false);
    setEditingIndex(null);
    handleReset();
  };

  const handleReset = () => {
    setJob({
      name: "",
      location: "",
      stage: "",
      role: "",
    });
  };

  return (
    <div className="tracker">
      <div className="form">
        <form action="" onSubmit={(e) => handlesubmit(e)}>
          <input
            type="text"
            placeholder="Company Name"
            value={job.name}
            onChange={(e) => setJob({ ...job, name: e.target.value })}
          />

          <input
            type="text"
            placeholder="Location"
            value={job.location}
            onChange={(e) => setJob({ ...job, location: e.target.value })}
          />

          <input
            type="text"
            placeholder="Role"
            value={job.role}
            onChange={(e) => setJob({ ...job, role: e.target.value })}
          />

          <select
            name="interview-stage"
            value={job.stage}
            onChange={(e) => setJob({ ...job, stage: e.target.value })}>
            <option value="">Select Interview Stage</option>
            <option value="applied">Applied</option>
            <option value="scheduled">Interview Scheduled</option>
            <option value="rejected">Rejected</option>
          </select>

          <button>{isEditing ? "Update" : "Submit"}</button>
        </form>
      </div>
      <JobList
        joblist={jobsList}
        setJobList={setJobsList}
        job={job}
        setJob={setJob}
        setEditingIndex={setEditingIndex}
        setEditing={setEditing}
      />
    </div>
  );
};

export default Tracker;
