import { useEffect, useState } from "react";
import {
    getAllUsers,
    deleteUser,
} from "../../services/adminService";

import DashboardLayout from "../../layouts/DashboardLayout";
import "./AdminUsers.css";

const AdminUsers = () => {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {

        try {

            const data = await getAllUsers();

            setUsers(data);

        } catch (error) {

            console.error(error);

            alert("Failed to load users");

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this user?")) {
            return;
        }

        try {

            await deleteUser(id);

            setUsers((prev) =>
                prev.filter((user) => user.id !== id)
            );

            alert("User deleted successfully.");

        } catch (error) {

            console.error(error);

            alert("Failed to delete user.");

        }

    };

    return (

        <DashboardLayout>

            <div className="container-fluid mt-4">

                <h2 className="page-title">
                    Manage Users
                </h2>

                {users.length === 0 ? (

                    <div className="alert alert-info">
                        No Users Found
                    </div>

                ) : (

                    <div className="row g-4">

                        {users.map((user) => (

                            <div
                                className="col-md-6"
                                key={user.id}
                            >

                                <div className="user-card">

                                    <h4>
                                        {user.name}
                                    </h4>

                                    <p className="user-email">
                                        📧 {user.email}
                                    </p>

                                    <p>
                                        <strong>Role:</strong> {user.role}
                                    </p>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() =>
                                            handleDelete(user.id)
                                        }
                                    >
                                        Delete User
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};

export default AdminUsers;