import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getJobById,
    updateJob,
} from "../../services/jobService";

import DashboardLayout from "../../layouts/DashboardLayout";

const EditJob = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [job, setJob] = useState({
        title: "",
        description: "",
        companyName: "",
        location: "",
        salary: "",
        experience: "",
        jobType: "FULL_TIME",
    });

    useEffect(() => {
        loadJob();
    }, [id]);

    const loadJob = async () => {

        try {

            const data = await getJobById(id);

            setJob({
                title: data.title || "",
                description: data.description || "",
                companyName: data.companyName || "",
                location: data.location || "",
                salary: data.salary || "",
                experience: data.experience || "",
                jobType: data.jobType || "FULL_TIME",
            });

        } catch (error) {

            console.error(error);
            alert("Failed to load job");

        }

    };

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const payload = {
                ...job,
                salary: Number(job.salary),
                experience: Number(job.experience),
            };

            await updateJob(id, payload);

            alert("Job Updated Successfully");

            navigate("/recruiter/jobs");

        } catch (error) {

            console.error(error);
            alert("Failed to update job");

        }

    };

    return (

        <DashboardLayout>

            <div className="container mt-4">

                <h2 className="mb-4">
                    Edit Job
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        className="form-control mb-3"
                        name="title"
                        placeholder="Job Title"
                        value={job.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        className="form-control mb-3"
                        name="description"
                        placeholder="Job Description"
                        rows="5"
                        value={job.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        className="form-control mb-3"
                        name="companyName"
                        placeholder="Company Name"
                        value={job.companyName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        className="form-control mb-3"
                        name="location"
                        placeholder="Location"
                        value={job.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        className="form-control mb-3"
                        name="salary"
                        placeholder="Salary"
                        value={job.salary}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        className="form-control mb-3"
                        name="experience"
                        placeholder="Experience (Years)"
                        value={job.experience}
                        onChange={handleChange}
                        required
                    />

                    <select
                        className="form-control mb-3"
                        name="jobType"
                        value={job.jobType}
                        onChange={handleChange}
                    >
                        <option value="FULL_TIME">Full Time</option>
                        <option value="PART_TIME">Part Time</option>
                        <option value="CONTRACT">Contract</option>
                        <option value="INTERNSHIP">Internship</option>
                    </select>

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Update Job
                    </button>

                </form>

            </div>

        </DashboardLayout>

    );
};

export default EditJob;