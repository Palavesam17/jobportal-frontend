import { Link } from "react-router-dom";
import { getRole } from "../utils/auth";
import "./Sidebar.css";

const Sidebar = () => {

    const role = getRole();

    const linkStyle = {
        color: "#ffffff",
        textDecoration: "none",
        display: "block",
        padding: "12px 0",
        fontSize: "16px"
    };

    return (

        <div className="sidebar">

            <h2 className="sidebar-title">
                Menu
            </h2>

            <hr />

            {/* Admin Menu */}
            {role === "ADMIN" && (
                <>

                    <Link
                        to="/admin/users"
                        style={linkStyle}
                    >
                        Manage Users
                    </Link>

                    <Link
                        to="/admin/jobs"
                        style={linkStyle}
                    >
                        Manage Jobs
                    </Link>

                    <Link
                        to="/admin/analytics"
                        style={linkStyle}
                    >
                        Analytics
                    </Link>

                </>
            )}

            {/* Recruiter Menu */}
            {role === "RECRUITER" && (
                <>

                    <Link
                        to="/recruiter/jobs"
                        style={linkStyle}
                    >
                        My Jobs
                    </Link>

                    <Link
                        to="/recruiter/create-job"
                        style={linkStyle}
                    >
                        Create Job
                    </Link>

                   

                </>
            )}

            {/* Candidate Menu */}
            {role === "CANDIDATE" && (
                <>

                    <Link
                        to="/jobs"
                        style={linkStyle}
                    >
                        Browse Jobs
                    </Link>

                    <Link
                        to="/applications"
                        style={linkStyle}
                    >
                        My Applications
                    </Link>

                    <Link
                        to="/profile"
                        style={linkStyle}
                    >
                        Profile
                    </Link>

                </>
            )}

        </div>

    );

};

export default Sidebar;