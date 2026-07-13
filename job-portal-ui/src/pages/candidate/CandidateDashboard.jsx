import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./CandidateDashboard.css";

function CandidateDashboard() {

    return (

        <DashboardLayout>

            <div className="candidate-dashboard container-fluid">

                <h2 className="dashboard-title">
                    Candidate Dashboard
                </h2>


                <div className="row g-4">


                    {/* Available Jobs */}
                    <div className="col-md-3">

                        <div className="dashboard-card">

                            <div className="card-icon">
                                💼
                            </div>

                            <h5>
                                Available Jobs
                            </h5>

                            <p>
                                Browse and apply for jobs.
                            </p>

                            <Link
                                to="/jobs"
                                className="dashboard-btn btn-primary-custom"
                            >
                                View Jobs
                            </Link>

                        </div>

                    </div>



                    {/* Applied Jobs */}
                    <div className="col-md-3">

                        <div className="dashboard-card">

                            <div className="card-icon">
                                📄
                            </div>

                            <h5>
                                Applied Jobs
                            </h5>

                            <p>
                                Track your job applications.
                            </p>

                            <Link
                                to="/applications"
                                className="dashboard-btn btn-success-custom"
                            >
                                My Applications
                            </Link>

                        </div>

                    </div>




                    {/* Profile */}
                    <div className="col-md-3">

                        <div className="dashboard-card">

                            <div className="card-icon">
                                👤
                            </div>

                            <h5>
                                Profile
                            </h5>

                            <p>
                                Update your profile details.
                            </p>

                            <Link
                                to="/profile"
                                className="dashboard-btn btn-info-custom"
                            >
                                View Profile
                            </Link>

                        </div>

                    </div>




                    

                    </div>


                </div>

            


        </DashboardLayout>

    );

}

export default CandidateDashboard;