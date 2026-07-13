import { useState } from "react";
import { uploadResume } from "../../services/profileService";

const ResumeUpload = ({ disabled = false }) => {

    const [file, setFile] = useState(null);

    const userId = localStorage.getItem("userId");

    const handleUpload = async () => {

        if (disabled) {
            alert("Please create your profile first.");
            return;
        }

        if (!file) {
            alert("Please select a PDF file");
            return;
        }

        if (!userId) {
            alert("User ID not found");
            return;
        }

        try {

            await uploadResume(userId, file);

            alert("Resume Uploaded Successfully");

            setFile(null);

            // Clear selected file from input
            document.getElementById("resumeFile").value = "";

        } catch (error) {

            console.error("Resume upload failed", error);

            alert("Resume Upload Failed");
        }
    };

    return (

        <div className="mt-3">

            <h5 className="mb-3">
                Upload Resume
            </h5>

            <input
                id="resumeFile"
                type="file"
                accept=".pdf"
                className="form-control"
                disabled={disabled}
                onChange={(e) => setFile(e.target.files[0])}
            />

            <button
                type="button"
                className="btn btn-success mt-3 w-100"
                onClick={handleUpload}
                disabled={disabled}
            >
                Upload Resume
            </button>

            {disabled && (
                <small className="text-muted d-block mt-2">
                    Create your profile first to enable resume upload.
                </small>
            )}

        </div>
    );
};

export default ResumeUpload;