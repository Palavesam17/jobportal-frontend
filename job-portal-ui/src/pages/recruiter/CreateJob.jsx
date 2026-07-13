import { useState } from "react";
import { createJob } from "../../services/jobService";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

const CreateJob = () => {

    const navigate = useNavigate();

    const [job, setJob] = useState({
        companyName: "",
        title: "",
        description: "",
        location: "",
        salary: "",
        experience: "",
        jobType: "FULL_TIME",
    });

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

            await createJob(payload);

            alert("Job Created Successfully");

            navigate("/recruiter/jobs");

        } catch (error) {

            console.error(error);
            alert("Job Creation Failed");

        }
    };

    return (
        <DashboardLayout>

            <div className="container mt-4">

                <h2>Create Job</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-2"
                        name="companyName"
                        placeholder="Company Name"
                        value={job.companyName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-2"
                        name="title"
                        placeholder="Job Title"
                        value={job.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        className="form-control mb-2"
                        name="description"
                        placeholder="Job Description"
                        value={job.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-2"
                        name="location"
                        placeholder="Location"
                        value={job.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        className="form-control mb-2"
                        name="salary"
                        placeholder="Salary"
                        value={job.salary}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        className="form-control mb-2"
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
                        Create Job
                    </button>

                </form>

            </div>

        </DashboardLayout>
    );
};

export default CreateJob;