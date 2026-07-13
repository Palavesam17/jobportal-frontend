import API from "../api/axiosConfig";

export const applyJob = async (jobId) => {

    const response = await API.post(
        "/api/applications",
        {
            jobId: jobId
        }
    );

    return response.data;
};

export const downloadResume = async (
    fileName
) => {

    const response = await API.get(
        `/api/profiles/resume/download/${fileName}`,
        {
            responseType:"blob"
        }
    );

    return response;
};


export const getMyApplications = async () => {

    const response = await API.get(
        "/api/applications/my"
    );

    return response.data;
};


export const getJobApplications = async (jobId) => {

    const response = await API.get(
        `/api/applications/job/${jobId}`
    );

    return response.data;
};


export const updateApplicationStatus = async (
    applicationId,
    status
) => {

    const response = await API.put(
        `/api/applications/${applicationId}/status`,
        null,
        {
            params: {
                status: status
            }
        }
    );

    return response.data;
};