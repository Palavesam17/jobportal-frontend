import { downloadResume } from "../../services/profileService";

const ResumeDownload = ({ fileName }) => {

    const handleDownload = async () => {

        if (!fileName) {
            alert("Resume not available");
            return;
        }

        try {

            const response = await downloadResume(fileName);

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = fileName;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);

        } catch (error) {

            console.error("Resume download failed", error);

            alert("Failed to download resume");
        }
    };

    return (

        <div className="mt-3">

            <h5 className="mb-3">
                Download Resume
            </h5>

            <button
    className="btn btn-success w-100"
    onClick={handleDownload}
>
    📄 Download Resume
</button>

            {!fileName && (
                <small className="text-muted d-block mt-2">
                    No resume uploaded yet.
                </small>
            )}

        </div>
    );
};

export default ResumeDownload;