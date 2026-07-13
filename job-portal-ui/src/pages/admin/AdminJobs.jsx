import { useEffect, useState } from "react";
import {
    getAllJobsAdmin,
    deleteJobAdmin,
} from "../../services/adminService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./AdminJobs.css";

const AdminJobs = () => {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {
    
            const data = await getAllJobsAdmin();
    
            console.log("Jobs Response:", data);
    
            setJobs(data.content || []);
    
        } catch (error) {
    
            console.error(error);
    
            alert("Failed to load jobs");
    
        }
    
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this job?")) {
            return;
        }

        try {

            await deleteJobAdmin(id);

            setJobs((prev) =>
                prev.filter((job) => job.id !== id)
            );

            alert("Job deleted successfully.");

        } catch (error) {

            console.error(error);

            alert("Failed to delete job.");

        }

    };

    return (

        <DashboardLayout>

            <div className="container-fluid mt-4">

                <h2 className="page-title">
                    Manage Jobs
                </h2>

                {jobs.length === 0 ? (

                    <div className="alert alert-info">
                        No Jobs Found
                    </div>

                ) : (

                    <div className="row g-4">

                        {jobs.map((job) => (

                            <div
                                className="col-md-6"
                                key={job.id}
                            >

                                <div className="admin-job-card">

                                    <h4>
                                        {job.title}
                                    </h4>

                                    <h6 className="company-name">
                                        {job.companyName}
                                    </h6>

                                    <p>
                                        📍 {job.location}
                                    </p>

                                    <p>
                                        💰 ₹{job.salary}
                                    </p>

                                    <p>
                                        Status :
                                        <strong>
                                            {" "}
                                            {job.status}
                                        </strong>
                                    </p>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() =>
                                            handleDelete(job.id)
                                        }
                                    >
                                        Delete Job
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};

export default AdminJobs;