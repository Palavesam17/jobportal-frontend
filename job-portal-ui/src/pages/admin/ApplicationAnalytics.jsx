import { useEffect, useState } from "react";
import { getApplicationAnalytics } from "../../services/adminService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./ApplicationAnalytics.css";

const ApplicationAnalytics = () => {

    const [data, setData] = useState({});

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {

        try {

            const result = await getApplicationAnalytics();

            setData(result);

        } catch (error) {

            console.error(error);

            alert("Failed to load analytics");

        }

    };

    return (

        <DashboardLayout>

            <div className="container-fluid mt-4">

                <h2 className="page-title">
                    Application Analytics
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">📄</div>
                            <h3>{data.totalApplications || 0}</h3>
                            <p>Total Applications</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">📝</div>
                            <h3>{data.applied || 0}</h3>
                            <p>Applied</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">👀</div>
                            <h3>{data.underReview || 0}</h3>
                            <p>Under Review</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">🎤</div>
                            <h3>{data.interview || 0}</h3>
                            <p>Interview</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">✅</div>
                            <h3>{data.selected || 0}</h3>
                            <p>Selected</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="analytics-card">
                            <div className="analytics-icon">❌</div>
                            <h3>{data.rejected || 0}</h3>
                            <p>Rejected</p>
                        </div>
                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default ApplicationAnalytics;