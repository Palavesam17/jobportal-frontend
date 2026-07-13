import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});


axiosInstance.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        // Don't send token for authentication APIs
        if (
            config.url.includes("/api/auth/login") ||
            config.url.includes("/api/auth/register")
        ) {
            delete config.headers.Authorization;
            return config;
        }


        if (
            token &&
            token !== "undefined" &&
            token !== "null"
        ) {

            config.headers.Authorization = `Bearer ${token}`;

        } else {

            delete config.headers.Authorization;

        }


        return config;

    },
    (error) => {
        return Promise.reject(error);
    }
);


export default axiosInstance;