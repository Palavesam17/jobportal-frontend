import { useEffect, useState } from "react";

import {
    getAllJobs,
    searchJobs
} from "../../services/jobService";

import {
    applyJob,
    getMyApplications
} from "../../services/applicationService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./Jobs.css";

const Jobs = () => {

    const [jobs, setJobs] = useState([]);
    const [appliedJobs, setAppliedJobs] = useState([]);

    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");

    useEffect(() => {
        loadJobs();
        loadAppliedJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const data = await getAllJobs();

            setJobs(data.content || []);

        } catch (error) {

            console.error(error);

            alert("Failed to load jobs");

            setJobs([]);

        }

    };

    const loadAppliedJobs = async () => {

        try {

            const data = await getMyApplications();

            const ids = (data.content || []).map(
                app => app.jobId
            );

            setAppliedJobs(ids);

        } catch (error) {

            console.error(
                "Failed to load applications",
                error
            );

        }

    };

    const handleSearch = async () => {

        try {

            const data = await searchJobs(
                title,
                location
            );

            setJobs(data.content || []);

        } catch (error) {

            console.error(error);

            alert("Failed to search jobs");

        }

    };

    const handleReset = async () => {

        setTitle("");
        setLocation("");

        loadJobs();

    };

    const handleApply = async (jobId) => {

        try {

            await applyJob(jobId);

            alert("Application submitted successfully");

            setAppliedJobs(prev => [
                ...prev,
                jobId
            ]);

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data ||
                "Failed to apply"
            );

        }

    };

    return (

        <DashboardLayout>

            <div className="container mt-4">

                <h2 className="page-title">
                    Available Jobs
                </h2>

                <div className="row mb-4">

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by Title"
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by Location"
                            value={location}
                            onChange={(e) =>
                                setLocation(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <button
                            className="btn btn-primary me-2"
                            onClick={handleSearch}
                        >
                            Search
                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={handleReset}
                        >
                            Reset
                        </button>

                    </div>

                </div>

                {jobs.length === 0 ? (

                    <div className="alert alert-info">
                        No jobs available.
                    </div>

                ) : (

                    <div className="row g-4">

                        {jobs.map((job) => (

                            <div
                                className="col-md-6"
                                key={job.id}
                            >

                                <div className="job-card">

                                    <h4>{job.title}</h4>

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
                                        💼 {job.experience} Years
                                    </p>

                                    <p className="description">
                                        {job.description}
                                    </p>

                                    <p>
                                        Status :
                                        <span
                                            className={
                                                job.status === "OPEN"
                                                    ? "status-open"
                                                    : "status-close"
                                            }
                                        >
                                            {" "}
                                            {job.status}
                                        </span>
                                    </p>

                                    <button
                                        className="btn btn-primary"
                                        disabled={
                                            appliedJobs.includes(job.id) ||
                                            job.status !== "OPEN"
                                        }
                                        onClick={() =>
                                            handleApply(job.id)
                                        }
                                    >
                                        {appliedJobs.includes(job.id)
                                            ? "Applied"
                                            : job.status !== "OPEN"
                                                ? "Closed"
                                                : "Apply Now"}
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

export default Jobs;