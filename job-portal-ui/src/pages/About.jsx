import "./About.css";

const About = () => {

    return (

        <div className="about-container">

            <h1>
                About Job Portal
            </h1>

            <p>
                Job Portal is a modern platform that connects
                candidates with recruiters and helps people
                find the right career opportunities.
            </p>

            <div className="about-cards">

                <div className="card">
                    <h3>
                        For Candidates
                    </h3>
                    <p>
                        Create profile, upload resume,
                        apply for jobs and track applications.
                    </p>
                </div>


                <div className="card">
                    <h3>
                        For Recruiters
                    </h3>
                    <p>
                        Post jobs, manage applicants and
                        find talented candidates.
                    </p>
                </div>


                <div className="card">
                    <h3>
                        Easy Hiring
                    </h3>
                    <p>
                        A simple platform to make recruitment
                        faster and easier.
                    </p>
                </div>

            </div>

        </div>

    );
};

export default About;