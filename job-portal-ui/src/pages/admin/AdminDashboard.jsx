import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getDashboardStats } from "../../services/adminService";
import DashboardLayout from "../../layouts/DashboardLayout";

import "./AdminDashboard.css";

const AdminDashboard = () => {

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalRecruiters: 0,
        totalCandidates: 0,
        totalJobs: 0,
        totalApplications: 0,
    });

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {

        try {

            const data = await getDashboardStats();

            setStats({
                totalUsers: data.totalUsers || 0,
                totalRecruiters: data.totalRecruiters || 0,
                totalCandidates: data.totalCandidates || 0,
                totalJobs: data.totalJobs || 0,
                totalApplications: data.totalApplications || 0,
            });

        } catch (error) {

            console.error("Failed to load dashboard:", error);

        }
    };

    return (

        <DashboardLayout>

            <div className="admin-dashboard container-fluid">

                <h2 className="dashboard-title">
                    Admin Dashboard
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <Link
                            to="/admin/users"
                            className="text-decoration-none"
                        >
                            <div className="stats-card">

                                <div className="stats-icon">
                                    👥
                                </div>

                                <h3>{stats.totalUsers}</h3>

                                <p>Total Users</p>

                            </div>
                        </Link>
                    </div>

                    <div className="col-md-4">
                        <Link
                            to="/admin/jobs"
                            className="text-decoration-none"
                        >
                            <div className="stats-card">

                                <div className="stats-icon">
                                    💼
                                </div>

                                <h3>{stats.totalJobs}</h3>

                                <p>Total Jobs</p>

                            </div>
                        </Link>
                    </div>

                    <div className="col-md-4">
                        <Link
                            to="/admin/applications"
                            className="text-decoration-none"
                        >
                            <div className="stats-card">

                                <div className="stats-icon">
                                    📄
                                </div>

                                <h3>{stats.totalApplications}</h3>

                                <p>Total Applications</p>

                            </div>
                        </Link>
                    </div>

                    <div className="col-md-6">

                        <div className="stats-card">

                            <div className="stats-icon">
                                🏢
                            </div>

                            <h3>{stats.totalRecruiters}</h3>

                            <p>Total Recruiters</p>

                        </div>

                    </div>

                    <div className="col-md-6">

                        <div className="stats-card">

                            <div className="stats-icon">
                                🎓
                            </div>

                            <h3>{stats.totalCandidates}</h3>

                            <p>Total Candidates</p>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default AdminDashboard;