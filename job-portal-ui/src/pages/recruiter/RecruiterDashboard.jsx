import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {

    return (

        <DashboardLayout>

            <div className="recruiter-dashboard container-fluid">

                <h2 className="dashboard-title">
                    Recruiter Dashboard
                </h2>


                <div className="row g-4">


                    {/* Create Job */}
                    <div className="col-md-4">

                        <div className="dashboard-card">

                            <div className="card-icon">
                                ➕
                            </div>

                            <h5>
                                Create Job
                            </h5>

                            <p>
                                Post a new job opening for candidates.
                            </p>

                            <Link
                                to="/recruiter/create-job"
                                className="dashboard-btn btn-primary-custom"
                            >
                                Create Job
                            </Link>

                        </div>

                    </div>



                    {/* My Jobs */}
                    <div className="col-md-4">

                        <div className="dashboard-card">

                            <div className="card-icon">
                                💼
                            </div>

                            <h5>
                                My Jobs
                            </h5>

                            <p>
                                Manage all your posted jobs.
                            </p>

                            <Link
                                to="/recruiter/jobs"
                                className="dashboard-btn btn-success-custom"
                            >
                                Manage Jobs
                            </Link>

                        </div>

                    </div>




                    {/* Applications */}
<div className="col-md-4">

<div className="dashboard-card">

    <div className="card-icon">
        📄
    </div>

    <h5>
        Applications
    </h5>

    <p>
        Review applications received for your jobs.
    </p>

    <Link
        to="/recruiter/jobs"
        className="dashboard-btn btn-info-custom"
    >
        View Applications
    </Link>

</div>

</div>

                </div>


            </div>


        </DashboardLayout>

    );

}

export default RecruiterDashboard;