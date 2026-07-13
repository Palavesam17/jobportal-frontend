import { useEffect, useState } from "react";
import { getMyApplications } from "../../services/applicationService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./ApplicationHistory.css";

const ApplicationHistory = () => {

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {

        try {

            const data = await getMyApplications();

            setApplications(data.content || data || []);

        } catch (error) {

            console.error(error);

            alert("Failed to load applications");

            setApplications([]);

        }

    };

    return (

        <DashboardLayout>

            <div className="container-fluid mt-4">

                <h2 className="page-title">
                    My Applications
                </h2>

                {applications.length === 0 ? (

                    <div className="alert alert-info">
                        No applications found.
                    </div>

                ) : (

                    <div className="row g-4">

                        {applications.map((app) => (

                            <div
                                className="col-md-6"
                                key={app.id}
                            >

                                <div className="application-card">

                                    <h4>
                                        {app.job?.title}
                                    </h4>

                                    <h6 className="company-name">
                                        {app.job?.companyName}
                                    </h6>

                                    <p>
                                        📍 {app.job?.location}
                                    </p>

                                    <p>
                                        💰 ₹{app.job?.salary}
                                    </p>

                                    <p>
                                        Applied:
                                        {" "}
                                        {app.appliedDate
                                            ? new Date(app.appliedDate).toLocaleDateString()
                                            : "-"}
                                    </p>

                                    <p>

                                        Status:

                                        <span
                                            className={`status-badge ${app.status?.toLowerCase()}`}
                                        >
                                            {app.status}
                                        </span>

                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};

export default ApplicationHistory;