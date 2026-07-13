import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const DashboardLayout = ({ children }) => {

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#f4f6f9"
            }}
        >

            {/* Top Navbar */}
            <Navbar />


            <div
                style={{
                    display: "flex",
                    minHeight: "calc(100vh - 70px)"
                }}
            >

                {/* Left Sidebar */}
                <Sidebar />


                {/* Main Content */}
                <main
                    style={{
                        flex: 1,
                        padding: "25px",
                        overflowY: "auto"
                    }}
                >

                    {children}

                </main>


            </div>


        </div>

    );

};

export default DashboardLayout;