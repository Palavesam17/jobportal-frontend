import { useState } from "react";
import { updateProfile } from "../../services/profileService";

const EditProfile = () => {

    const userId = localStorage.getItem("userId");

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        skills: "",
        education: "",
        experience: "",
        companyName: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateProfile(
                userId,
                formData
            );

            alert(
                "Profile Updated Successfully"
            );

        } catch (error) {

            console.error(error);

            alert(
                "Profile Update Failed"
            );
        }
    };

    return (
        <div>

            <h2>Edit Profile</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills"
                    value={formData.skills}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="education"
                    placeholder="Education"
                    value={formData.education}
                    onChange={handleChange}
                />

                <textarea
                    name="experience"
                    placeholder="Experience"
                    value={formData.experience}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                />

                <button type="submit">
                    Update
                </button>

            </form>

        </div>
    );
};

export default EditProfile;