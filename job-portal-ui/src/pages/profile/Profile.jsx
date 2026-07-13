import { useEffect, useState } from "react";

import {
    getProfile,
    createProfile,
    updateProfile,
} from "../../services/profileService";

import ResumeUpload from "./ResumeUpload";
import ResumeDownload from "./ResumeDownload";
import DashboardLayout from "../../layouts/DashboardLayout";

import "./Profile.css";

const Profile = () => {

    const userId = localStorage.getItem("userId");

    const [profileExists, setProfileExists] = useState(false);

    const [isEditing, setIsEditing] = useState(false);

    const [loading, setLoading] = useState(true);

    const [profile, setProfile] = useState({
        fullName: "",
        phone: "",
        skills: "",
        education: "",
        experience: "",
        resumeUrl: "",
    });

    useEffect(() => {
        if (userId) {
            loadProfile();
        } else {
            setLoading(false);
        }
    }, [userId]);

    const loadProfile = async () => {

        try {

            const data = await getProfile(userId);

            setProfileExists(true);

            setProfile({
                fullName: data.fullName || "",
                phone: data.phone || "",
                skills: data.skills || "",
                education: data.education || "",
                experience: data.experience || "",
                resumeUrl: data.resumeUrl || "",
            });

        } catch (error) {

            if (error.response?.status === 404) {

                setProfileExists(false);

                setProfile({
                    fullName: "",
                    phone: "",
                    skills: "",
                    education: "",
                    experience: "",
                    resumeUrl: "",
                });

            } else {

                console.error("Failed to load profile", error);

            }

        } finally {

            setLoading(false);

        }
    };

    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (!userId) {
                alert("User not found");
                return;
            }

            if (profileExists) {

                await updateProfile(userId, {
                    fullName: profile.fullName,
                    phone: profile.phone,
                    skills: profile.skills,
                    education: profile.education,
                    experience: profile.experience,
                });

                alert("Profile Updated Successfully");

                setIsEditing(false);

            } else {

                await createProfile({
                    userId,
                    role: localStorage.getItem("role"),
                    email: localStorage.getItem("email"),
                    fullName: profile.fullName,
                    phone: profile.phone,
                    skills: profile.skills,
                    education: profile.education,
                    experience: profile.experience,
                });

                alert("Profile Created Successfully");

                setProfileExists(true);

                setIsEditing(false);

            }

            loadProfile();

        } catch (error) {

            console.error(error);

            alert("Failed to Save Profile");

        }
    };

    if (loading) {

        return (
            <DashboardLayout>
                <div className="container mt-5 text-center">
                    <h4>Loading Profile...</h4>
                </div>
            </DashboardLayout>
        );

    }

    return (
        <DashboardLayout>

        <div className="container mt-4">

            <h2 className="mb-4 text-center">
                My Profile
            </h2>

            <div className="row">

                {/* Profile Card */}

                <div className="col-lg-8 mb-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            {!profileExists ? (

                                <>
                                    <h4 className="mb-4">
                                        Create Profile
                                    </h4>

                                    <form onSubmit={handleSubmit}>

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            name="fullName"
                                            value={profile.fullName}
                                            onChange={handleChange}
                                            placeholder="Full Name"
                                            required
                                        />

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            name="phone"
                                            value={profile.phone}
                                            onChange={handleChange}
                                            placeholder="Phone Number"
                                            required
                                        />

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            name="skills"
                                            value={profile.skills}
                                            onChange={handleChange}
                                            placeholder="Skills"
                                        />

                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            name="education"
                                            value={profile.education}
                                            onChange={handleChange}
                                            placeholder="Education"
                                        />

                                        <input
                                            type="text"
                                            className="form-control mb-4"
                                            name="experience"
                                            value={profile.experience}
                                            onChange={handleChange}
                                            placeholder="Experience"
                                        />

                                        <button
                                            className="btn btn-success w-100"
                                            type="submit"
                                        >
                                            Create Profile
                                        </button>

                                    </form>

                                </>

                            ) : (

                                <>
                                    <div className="d-flex justify-content-between align-items-center mb-4">

                                        <h4>My Profile</h4>

                                        {!isEditing && (

                                            <button
                                                className="btn btn-warning"
                                                onClick={() => setIsEditing(true)}
                                            >
                                                Edit Profile
                                            </button>

                                        )}

                                    </div>

                                    {isEditing ? (

                                        <form onSubmit={handleSubmit}>

                                            <input
                                                className="form-control mb-3"
                                                name="fullName"
                                                value={profile.fullName}
                                                onChange={handleChange}
                                            />

                                            <input
                                                className="form-control mb-3"
                                                name="phone"
                                                value={profile.phone}
                                                onChange={handleChange}
                                            />

                                            <input
                                                className="form-control mb-3"
                                                name="skills"
                                                value={profile.skills}
                                                onChange={handleChange}
                                            />

                                            <input
                                                className="form-control mb-3"
                                                name="education"
                                                value={profile.education}
                                                onChange={handleChange}
                                            />

                                            <input
                                                className="form-control mb-4"
                                                name="experience"
                                                value={profile.experience}
                                                onChange={handleChange}
                                            />

                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-primary"
                                                    type="submit"
                                                >
                                                    Update Profile
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-secondary"
                                                    onClick={() => setIsEditing(false)}
                                                >
                                                    Cancel
                                                </button>

                                            </div>

                                        </form>

                                    ) : (                                            <div className="table-responsive">

                                        <table className="table table-bordered table-striped">

                                            <tbody>

                                                <tr>
                                                    <th width="30%">Full Name</th>
                                                    <td>{profile.fullName}</td>
                                                </tr>

                                                <tr>
                                                    <th>Phone</th>
                                                    <td>{profile.phone}</td>
                                                </tr>

                                                <tr>
                                                    <th>Skills</th>
                                                    <td>{profile.skills}</td>
                                                </tr>

                                                <tr>
                                                    <th>Education</th>
                                                    <td>{profile.education}</td>
                                                </tr>

                                                <tr>
                                                    <th>Experience</th>
                                                    <td>{profile.experience}</td>
                                                </tr>

                                            </tbody>

                                        </table>

                                    </div>

                                )}

                            </>

                        )}

                    </div>

                </div>

            </div>

            {/* Resume Card */}

            <div className="col-lg-4">

                <div className="card shadow-sm">

                    <div className="card-body">

                        <h4 className="mb-3">
                            Resume
                        </h4>

                        <ResumeUpload
                            disabled={!profileExists}
                        />

                        <hr />

                        {profileExists ? (

                            profile.resumeUrl ? (

                                <ResumeDownload
                                    fileName={profile.resumeUrl}
                                />

                            ) : (

                                <div className="alert alert-warning">
                                    No resume uploaded yet.
                                </div>

                            )

                        ) : (

                            <div className="alert alert-info">

                                Please create your profile first.<br />

                                Resume Upload and Download will be enabled after your profile is created.

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>

    </div>

</DashboardLayout>

);

};

export default Profile;
    