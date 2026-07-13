import { Link, useNavigate } from "react-router-dom";
import {
    getRole,
    isLoggedIn,
    logout
} from "../utils/auth";

const Navbar = () => {

    const role = getRole();
    const navigate = useNavigate();

    const handleLogout = () => {

        logout();
        localStorage.clear();

        navigate("/", {
            replace: true
        });

    };

    const linkStyle = {
        color: "#ffffff",
        textDecoration: "none",
        fontWeight: "600",
        marginRight: "20px"
    };

    const dashboardPath = {

        ADMIN: "/admin/dashboard",
        RECRUITER: "/recruiter/dashboard",
        CANDIDATE: "/candidate/dashboard"

    };

    const dashboardName = {

        ADMIN: "Admin Dashboard",
        RECRUITER: "Recruiter Dashboard",
        CANDIDATE: "Candidate Dashboard"

    };

    return (

        <nav
            style={{
                background: "#1976d2",
                color: "#ffffff",
                padding: "15px 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
            }}
        >

            {/* Left Side */}
            <h3
                style={{
                    margin: 0,
                    fontWeight: "bold"
                }}
            >
                JobPortal
            </h3>

            {/* Right Side */}
            {isLoggedIn() && (

                <div
                    style={{
                        display: "flex",
                        alignItems: "center"
                    }}
                >

                    <Link
                        to={dashboardPath[role]}
                        style={linkStyle}
                    >
                        {dashboardName[role]}
                    </Link>

                    <button
                        onClick={handleLogout}
                        style={{
                            padding: "8px 18px",
                            border: "none",
                            borderRadius: "5px",
                            background: "#ffffff",
                            color: "#1976d2",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        Logout
                    </button>

                </div>

            )}

        </nav>

    );

};

export default Navbar;