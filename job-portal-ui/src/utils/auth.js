import { jwtDecode } from "jwt-decode";

export const saveToken = (token) => {
    localStorage.setItem("token", token);
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const removeToken = () => {
    localStorage.removeItem("token");
};

export const getUser = () => {

    const token = getToken();

    if (!token) {
        return null;
    }

    try {

        return jwtDecode(token);

    } catch {

        return null;

    }

};

export const getRole = () => {

    const user = getUser();

    return user?.role || "";

};

export const isAuthenticated = () => {

    const token = getToken();

    if (!token) {
        return false;
    }

    try {

        jwtDecode(token);

        return true;

    } catch {

        return false;

    }

};

export const isLoggedIn = () => {

    return isAuthenticated();

};

export const logout = () => {

    removeToken();

};