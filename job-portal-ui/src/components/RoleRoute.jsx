import { Navigate } from "react-router-dom";
import { getRole } from "../utils/auth";

const RoleRoute = ({ role, children }) => {

    const userRole = getRole();
    console.log("Expected Role:", role);
console.log("Actual Role:", userRole);

    if (userRole !== role) {

        return (
            <Navigate
                to="/unauthorized"
                replace
            />
        );

    }

    return children;

};

export default RoleRoute;