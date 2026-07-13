import API from "../api/axiosConfig";

// Create Profile
export const createProfile = async (profileData) => {
    const response = await API.post("/api/profiles", profileData);
    return response.data;
};

// Get Profile
export const getProfile = async (userId) => {
    const response = await API.get(`/api/profiles/${userId}`);
    return response.data;
};

// Check Profile Exists
export const profileExists = async (userId) => {
    const response = await API.get(`/api/profiles/exists/${userId}`);
    return response.data;
};

// Update Profile
export const updateProfile = async (userId, profileData) => {
    const response = await API.put(`/api/profiles/${userId}`, {
        fullName: profileData.fullName,
        phone: profileData.phone,
        skills: profileData.skills,
        education: profileData.education,
        experience: profileData.experience,
        companyName: profileData.companyName,
    });

    return response.data;
};

// Delete Profile
export const deleteProfile = async (userId) => {
    const response = await API.delete(`/api/profiles/${userId}`);
    return response.data;
};

// Upload Resume
export const uploadResume = async (userId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await API.post(
        `/api/profiles/resume/${userId}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Download Resume
export const downloadResume = async (fileName) => {
    const response = await API.get(
        `/api/profiles/resume/download/${fileName}`,
        {
            responseType: "blob",
        }
    );

    return response;
};