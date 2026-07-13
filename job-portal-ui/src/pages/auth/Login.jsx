import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../../services/authService";
import { saveToken } from "../../utils/auth";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (event) => {

        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();
        setError("");
    
        try {
    
            const response = await loginUser(formData);
    
            console.log("Login Response:", response);
    
            const token = response.accessToken || response.token;
    
            if (!token) {
                alert("Token not found in login response");
                return;
            }
    
            localStorage.setItem("token", token);
    
            if (response.userId) {
                localStorage.setItem("userId", response.userId);
            }
    
            if (response.role) {
                localStorage.setItem("role", response.role);
            }
    
            if (response.email) {
                localStorage.setItem("email", response.email);
            }
    
            saveToken(token);
    
            console.log("Stored Token:", localStorage.getItem("token"));
            console.log("Stored UserId:", localStorage.getItem("userId"));
            console.log("Stored Role:", localStorage.getItem("role"));
            console.log("Stored Email:", localStorage.getItem("email"));
    
            if (response.role === "ADMIN") {
    
                navigate("/admin/dashboard");
    
            } else if (response.role === "RECRUITER") {
    
                navigate("/recruiter/dashboard");
    
            } else {
    
                navigate("/candidate/dashboard");
    
            }
    
        } catch (error) {
    
            setError(
                error.response?.data?.message ||
                "Login Failed"
            );
    
        }
    
    };
    

    return (

        <div
            style={{
                width: "400px",
                margin: "80px auto"
            }}
        >

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

            <br />

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            <br />

            <Link to="/register">
                Create Account
            </Link>

        </div>

    );

};

export default Login;