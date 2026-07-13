import { useEffect, useState } from "react";
import { getProfile } from "../../services/profileService";

const ViewProfile = () => {

    const [profile, setProfile] = useState(null);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const data = await getProfile(userId);

            setProfile(data);

        } catch (error) {

            console.error(
                "Failed to load profile",
                error
            );
        }
    };

    if (!profile) {
        return <p>Loading...</p>;
    }

    return (

        <div className="container mt-4">

            <h2>My Profile</h2>

            <div className="card p-3">

                <p><strong>Full Name:</strong> {profile.fullName}</p>

                <p><strong>Email:</strong> {profile.email}</p>

                <p><strong>Phone:</strong> {profile.phone}</p>

                <p><strong>Skills:</strong> {profile.skills}</p>

                <p><strong>Education:</strong> {profile.education}</p>

                <p><strong>Experience:</strong> {profile.experience}</p>

                <p><strong>Company Name:</strong> {profile.companyName}</p>

                <p><strong>Role:</strong> {profile.role}</p>

            </div>

        </div>
    );
};

export default ViewProfile;