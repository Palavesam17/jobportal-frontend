import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    getJobApplications,
    updateApplicationStatus,
    downloadResume,
} from "../../services/applicationService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./ApplicationsList.css";


const ApplicationsList = () => {

    const { jobId } = useParams();

    const [applications, setApplications] = useState([]);



    useEffect(() => {

        loadApplications();

    }, [jobId]);



    const loadApplications = async () => {

        try {

            const data =
                await getJobApplications(jobId);


            setApplications(
                data.content || data || []
            );


        } catch (error) {

            console.error(error);

            alert(
                "Failed to load applications"
            );

            setApplications([]);

        }

    };




    const changeStatus = async (
        applicationId,
        status
    ) => {

        try {

            await updateApplicationStatus(
                applicationId,
                status
            );


            alert(
                "Status Updated"
            );


            loadApplications();


        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update status"
            );

        }

    };





    const handleResumeDownload = async (
        fileName
    ) => {

        try {

            const response =
                await downloadResume(fileName);



            const url =
                window.URL.createObjectURL(
                    new Blob([response.data])
                );



            const link =
                document.createElement("a");



            link.href = url;


            link.download =
                fileName.split("/").pop();



            document.body.appendChild(link);


            link.click();


            link.remove();



            window.URL.revokeObjectURL(url);



        } catch (error) {

            console.error(error);

            alert(
                "Resume download failed"
            );

        }

    };





    return (

        <DashboardLayout>


            <div className="container-fluid mt-4">


                <h2 className="page-title">
                    Applications
                </h2>




                {applications.length === 0 ? (


                    <div className="alert alert-info">

                        No applications found.

                    </div>



                ) : (



                    <div className="row g-4">



                        {applications.map((app)=>(


                            <div
                                className="col-md-6"
                                key={app.id}
                            >


                                <div className="application-card">



                                    <h5>
                                        👤 {app.candidateName}
                                    </h5>



                                    <p className="email">

                                        {app.candidateEmail}

                                    </p>




                                    <div className="application-info">


                                        <p>
                                            Status:
                                            {" "}

                                            <span
                                                className={`status ${app.status.toLowerCase()}`}
                                            >
                                                {app.status}
                                            </span>

                                        </p>


                                    </div>





                                    <div className="application-actions">


                                        {
                                            app.resumeUrl ? (

                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={() =>
                                                        handleResumeDownload(
                                                            app.resumeUrl
                                                        )
                                                    }
                                                >

                                                    Download Resume

                                                </button>


                                            ) : (

                                                <span>
                                                    No Resume
                                                </span>

                                            )

                                        }





                                        <select

                                            className="form-select form-select-sm"

                                            value={app.status}

                                            onChange={(e)=>
                                                changeStatus(
                                                    app.id,
                                                    e.target.value
                                                )
                                            }

                                        >

                                            <option value="APPLIED">
                                                APPLIED
                                            </option>

                                            <option value="UNDER_REVIEW">
                                                UNDER_REVIEW
                                            </option>

                                            <option value="INTERVIEW">
                                                INTERVIEW
                                            </option>

                                            <option value="SELECTED">
                                                SELECTED
                                            </option>

                                            <option value="REJECTED">
                                                REJECTED
                                            </option>


                                        </select>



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


export default ApplicationsList;