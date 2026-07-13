import { Routes, Route } from "react-router-dom";

// Auth
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Common
import Home from "../pages/Home";
import About from "../pages/About";



import Unauthorized from "../pages/Unauthorized";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminJobs from "../pages/admin/AdminJobs";
import ApplicationAnalytics from "../pages/admin/ApplicationAnalytics";

// Recruiter
import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import MyJobs from "../pages/recruiter/MyJobs";
import CreateJob from "../pages/recruiter/CreateJob";
import EditJob from "../pages/recruiter/EditJob";
import ApplicationsList from "../pages/recruiter/ApplicationsList";

// Candidate
import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import Jobs from "../pages/candidate/Jobs";
import ApplicationHistory from "../pages/candidate/ApplicationHistory";

// Profile
import Profile from "../pages/profile/Profile";
import ViewProfile from "../pages/profile/ViewProfile";

// Security
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRoute from "../components/RoleRoute";

const AppRoutes = () => {
    return (
        <Routes>

            {/* Public Routes */}

            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route  path="/about"  element={<About />} />

            {/* Candidate */}

            <Route
                path="/candidate/dashboard"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="CANDIDATE">
                            <CandidateDashboard />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/jobs"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="CANDIDATE">
                            <Jobs />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/applications"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="CANDIDATE">
                            <ApplicationHistory />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            {/* Profile */}

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="CANDIDATE">
                            <Profile />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile/view"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="CANDIDATE">
                            <ViewProfile />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            {/* Recruiter */}

           
{/* Recruiter */}

<Route
    path="/recruiter/dashboard"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <RecruiterDashboard />
            </RoleRoute>
        </ProtectedRoute>
    }
/>


<Route
    path="/recruiter/jobs"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <MyJobs />
            </RoleRoute>
        </ProtectedRoute>
    }
/>


<Route
    path="/recruiter/create-job"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <CreateJob />
            </RoleRoute>
        </ProtectedRoute>
    }
/>


// Sidebar Applications List route

<Route
    path="/recruiter/applications"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <ApplicationsList />
            </RoleRoute>
        </ProtectedRoute>
    }
/>


// Edit Job

<Route
    path="/recruiter/jobs/edit/:id"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <EditJob />
            </RoleRoute>
        </ProtectedRoute>
    }
/>


// Specific Job Applications (keep this)

<Route
    path="/recruiter/jobs/:jobId/applications"
    element={
        <ProtectedRoute>
            <RoleRoute role="RECRUITER">
                <ApplicationsList />
            </RoleRoute>
        </ProtectedRoute>
    }
/>

            {/* Admin */}

            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="ADMIN">
                            <AdminDashboard />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/users"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="ADMIN">
                            <AdminUsers />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/jobs"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="ADMIN">
                            <AdminJobs />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/analytics"
                element={
                    <ProtectedRoute>
                        <RoleRoute role="ADMIN">
                            <ApplicationAnalytics />
                        </RoleRoute>
                    </ProtectedRoute>
                }
            />

            {/* 404 */}

            <Route
                path="*"
                element={
                    <h2 style={{ textAlign: "center" }}>
                        Page Not Found
                    </h2>
                }
            />

        </Routes>
    );
};

export default AppRoutes;