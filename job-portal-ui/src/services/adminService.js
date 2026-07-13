import API from "../api/axiosConfig";

// Dashboard
export const getDashboardStats = async () => {
    const response = await API.get("/api/auth/dashboard");
    return response.data;
};

// Users
export const getAllUsers = async () => {
    const response = await API.get("/api/auth/users");
    return response.data;
};

export const deleteUser = async (id) => {
    const response = await API.delete(`/api/auth/users/${id}`);
    return response.data;
};

// Jobs
export const getAllJobsAdmin = async (page = 0, size = 10) => {
    const response = await API.get(
        `/api/jobs?page=${page}&size=${size}`
    );
    return response.data;
};

export const deleteJobAdmin = async (id) => {
    const response = await API.delete(`/api/jobs/${id}`);
    return response.data;
};

// Applications
export const getAllApplicationsAdmin = async (page = 0, size = 10) => {
    const response = await API.get(
        `/api/applications?page=${page}&size=${size}`
    );
    return response.data;
};

export const deleteApplicationAdmin = async (id) => {
    const response = await API.delete(
        `/api/applications/${id}`
    );
    return response.data;
};

// ✅ Fixed endpoint
export const getApplicationAnalytics = async () => {
    const response = await API.get("/api/applications/admin/stats");
    return response.data;
};