import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getRecruiterJobs,
    deleteJob,
    updateJobStatus,
} from "../../services/jobService";

import DashboardLayout from "../../layouts/DashboardLayout";

import "./MyJobs.css";


const MyJobs = () => {

    const [jobs, setJobs] = useState([]);


    useEffect(() => {
        loadJobs();
    }, []);



    const loadJobs = async () => {

        try {

            const data = await getRecruiterJobs();

            setJobs(data);

        } catch (error) {

            console.error(
                "Error loading jobs:",
                error
            );

        }

    };



    const handleDelete = async (jobId) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this job?"
            );


        if (!confirmDelete) return;


        try {

            await deleteJob(jobId);


            setJobs((prevJobs) =>
                prevJobs.filter(
                    (job) => job.id !== jobId
                )
            );


            alert("Job deleted successfully!");

        } catch (error) {

            console.error(
                "Error deleting job:",
                error
            );

            alert(
                "Failed to delete job."
            );

        }

    };



    const handleStatusChange = async (
        jobId,
        currentStatus
    ) => {


        const newStatus =
            currentStatus === "OPEN"
                ? "CLOSED"
                : "OPEN";


        try {

            const updatedJob =
                await updateJobStatus(
                    jobId,
                    newStatus
                );


            setJobs((prevJobs) =>
                prevJobs.map((job) =>
                    job.id === jobId
                        ? updatedJob
                        : job
                )
            );


        } catch (error) {

            console.error(
                "Status update failed:",
                error
            );

            alert(
                "Failed to update status."
            );

        }

    };



    return (

        <DashboardLayout>


            <div className="container-fluid mt-4">


                <h2 className="page-title">
                    My Jobs
                </h2>



                {jobs.length === 0 ? (

                    <div className="alert alert-info">

                        No jobs posted yet.

                    </div>


                ) : (


                    <div className="row g-4">


                        {jobs.map((job) => (

                            <div
                                className="col-md-6"
                                key={job.id}
                            >

                                <div className="job-card">


                                    <h4>
                                        {job.title}
                                    </h4>


                                    <h6 className="company-name">
                                        {job.companyName}
                                    </h6>



                                    <div className="job-meta">


                                        <p>
                                            📍 {job.location}
                                        </p>


                                        <p>
                                            💰 ₹{job.salary}
                                        </p>


                                        <p>
                                            Status:
                                            {" "}
                                            <span
                                                className={
                                                    job.status === "OPEN"
                                                        ? "status-open"
                                                        : "status-close"
                                                }
                                            >
                                                {job.status}
                                            </span>
                                        </p>


                                    </div>




                                    <div className="job-actions">


                                        <Link
                                            to={`/recruiter/jobs/${job.id}/applications`}
                                            className="btn btn-primary btn-sm"
                                        >
                                            View Applicants
                                        </Link>


                                        <Link
                                            to={`/recruiter/jobs/edit/${job.id}`}
                                            className="btn btn-warning btn-sm"
                                        >
                                            Edit
                                        </Link>



                                        <button
                                            className="btn btn-secondary btn-sm"
                                            onClick={() =>
                                                handleStatusChange(
                                                    job.id,
                                                    job.status
                                                )
                                            }
                                        >

                                            {
                                                job.status === "OPEN"
                                                    ? "Close Job"
                                                    : "Reopen Job"
                                            }

                                        </button>



                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                handleDelete(job.id)
                                            }
                                        >

                                            Delete

                                        </button>


                                    </div>


                                </div>


                            </div>

                        ))}


                    </div>

                )}


            </div>


        </DashboardLayout>

    );

};


export default MyJobs;