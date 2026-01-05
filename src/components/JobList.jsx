import React from "react";

const JobList = ({
  joblist,
  setJobList,
  job,
  setJob,
  setEditing,
  setEditingIndex,
}) => {
  // handle delete operation
  const handleDelete = (idx) => {
    const jobs = joblist.filter((job, index) => index !== idx);
    setJobList(jobs);
  };

  // handle update

  const handleUpdate = (idx) => {
    setJob(joblist[idx]);
    setEditing(true);
    setEditingIndex(idx);
  };

  return (
    <div>
      <table>
        <thead>
          <tr className="table-heading">
            <th>Name</th>
            <th>Location</th>
            <th>Role</th>
            <th>Stage</th>
          </tr>
        </thead>
        <tbody>
          {joblist &&
            joblist.map((job, idx) => {
              return (
                <tr className="joblist " key={idx}>
                  <td>{job.name}</td>
                  <td>{job.location}</td>
                  <td>{job.role}</td>
                  <td>{job.stage}</td>
                  <div className="action-buttons">
                   
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(idx)}>
                      Delete
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => handleUpdate(idx)}>
                      Edit
                    </button>
                  </div>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default JobList;
