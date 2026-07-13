import API from "../api/axiosConfig";

export const getAllJobs = async (page = 0, size = 10) => {
  const response = await API.get(`/api/jobs?page=${page}&size=${size}`);
  return response.data;
};

export const getJobById = async (id) => {
  const response = await API.get(`/api/jobs/${id}`);
  return response.data;
};

export const createJob = async (job) => {
  const response = await API.post("/api/jobs", job);
  return response.data;
};

export const updateJob = async (id, job) => {
  const response = await API.put(`/api/jobs/${id}`, job);
  return response.data;
};

export const deleteJob = async (id) => {
  const response = await API.delete(`/api/jobs/${id}`);
  return response.data;
};

export const getRecruiterJobs = async () => {
  const response = await API.get("/api/jobs/recruiter");
  return response.data;
};

export const updateJobStatus = async (jobId, status) => {
  const response = await API.patch(
    `/api/jobs/${jobId}/status?status=${status}`
  );
  return response.data;
};

// ✅ Single Search API
export const searchJobs = async (
  title = "",
  location = "",
  page = 0,
  size = 6
) => {
  const response = await API.get("/api/jobs/search", {
    params: {
      title,
      location,
      page,
      size,
    },
  });

  return response.data;
};

export const getRecruiterStats = async (recruiterId) => {
  const response = await API.get(`/api/jobs/stats/${recruiterId}`);
  return response.data;
};

export const getJobCount = async () => {
  const response = await API.get("/api/jobs/count");
  return response.data;
};