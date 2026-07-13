import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser, registerUser } from "../services/authService";
import { saveToken } from "../utils/tokenUtil";

import "./Home.css";

const Home = () => {

    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);

    const [error, setError] = useState("");

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        role: "CANDIDATE"
    });

    const handleLoginChange = (e) => {

        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });

    };

    const handleRegisterChange = (e) => {

        setRegisterData({
            ...registerData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        try {

            const response = await loginUser(loginData);

            console.log("Login Response:", response);

            const token =
                response.accessToken ||
                response.token;

            if (!token) {
                alert("Token not found");
                return;
            }

            localStorage.setItem(
                "token",
                token
            );

            if (response.userId) {
                localStorage.setItem(
                    "userId",
                    response.userId
                );
            }

            if (response.role) {
                localStorage.setItem(
                    "role",
                    response.role
                );
            }

            if (response.email) {
                localStorage.setItem(
                    "email",
                    response.email
                );
            }

            saveToken(token);

            console.log("Stored Token:", localStorage.getItem("token"));
            console.log("Stored UserId:", localStorage.getItem("userId"));
            console.log("Stored Role:", localStorage.getItem("role"));
            console.log("Stored Email:", localStorage.getItem("email"));

            if (response.role === "ADMIN") {

                navigate("/admin/dashboard");

            }
            else if (response.role === "RECRUITER") {

                navigate("/recruiter/dashboard");

            }
            else {

                navigate("/candidate/dashboard");

            }

        }
        catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await registerUser(registerData);

            alert("Registration Successful");

            setRegisterData({
                name: "",
                email: "",
                password: "",
                role: "CANDIDATE"
            });

            setIsLogin(true);

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }

    };

    return (

        <div className="home-container">

<nav className="navbar">

<div className="logo">
    Job Portal
</div>

<div className="nav-links">

    <a href="/">
        Home
    </a>

    <a href="/about">
        About
    </a>

</div>

</nav>

            <section className="hero-section">

                <div className="left-section">

                    <h1>
                        Find Your Dream Job Today
                    </h1>

                    <p>
                        Connect with top companies,
                        recruiters and opportunities.
                        Build your career with our
                        modern job portal platform.
                    </p>

                    <ul>
                        <li>🚀 Thousands of Jobs</li>
                        <li>🏢 Top Recruiters</li>
                        <li>📄 Resume Management</li>
                        <li>📊 Application Tracking</li>
                    </ul>

                </div>

                <div className="login-card">

                    {isLogin ? (

                        <>

                            <h2>Login</h2>

                            <form onSubmit={handleSubmit}>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={loginData.email}
                                    onChange={handleLoginChange}
                                    required
                                />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={loginData.password}
                                    onChange={handleLoginChange}
                                    autoComplete="current-password"
                                    required
                                />

                                <button type="submit">
                                    Login
                                </button>

                            </form>

                            {error && (
                                <p
                                    style={{
                                        color: "red",
                                        marginTop: "10px"
                                    }}
                                >
                                    {error}
                                </p>
                            )}

                            <p>

                                Don't have an account?

                                <span
                                    className="switch-link"
                                    onClick={() =>
                                        setIsLogin(false)
                                    }
                                >
                                    Register
                                </span>

                            </p>

                        </>

                    ) : (

                        <>

                            <h2>Register</h2>

                            <form onSubmit={handleRegister}>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={registerData.name}
                                    onChange={handleRegisterChange}
                                    required
                                />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={registerData.email}
                                    onChange={handleRegisterChange}
                                    required
                                />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={registerData.password}
                                    onChange={handleRegisterChange}
                                    required
                                />

                                <select
                                    name="role"
                                    value={registerData.role}
                                    onChange={handleRegisterChange}
                                >
                                    <option value="CANDIDATE">
                                        Candidate
                                    </option>

                                    <option value="RECRUITER">
                                        Recruiter
                                    </option>


                                </select>

                                <button type="submit">
                                    Register
                                </button>

                            </form>

                            <p>

                                Already have an account?

                                <span
                                    className="switch-link"
                                    onClick={() =>
                                        setIsLogin(true)
                                    }
                                >
                                    Login
                                </span>

                            </p>

                        </>

                    )}

                </div>

            </section>

        </div>

    );

};

export default Home;