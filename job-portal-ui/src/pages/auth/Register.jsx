import { useState } from "react";

import { Link } from "react-router-dom";

import {registerUser} from "../../services/authService";

const Register = () => {

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
        role: "CANDIDATE"

    });

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]:
                event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        try {

            await registerUser(formData);

            setMessage(

                "Registration Successful"

            );

            setFormData({

                name: "",
                email: "",
                password: "",
                role: "CANDIDATE"

            });

        }
        catch (error) {

            setError(

                error.response?.data?.message ||

                "Registration Failed"

            );

        }

    };

    return (

        <div
            style={{
                width: "400px",
                margin: "80px auto"
            }}
        >

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >

                    <option value="CANDIDATE">

                        Candidate

                    </option>

                    <option value="RECRUITER">

                        Recruiter

                    </option>

                </select>

                <br /><br />

                <button type="submit">

                    Register

                </button>

            </form>

            <br />

            {message &&

                <p
                    style={{
                        color: "green"
                    }}
                >
                    {message}
                </p>

            }

            {error &&

                <p
                    style={{
                        color: "red"
                    }}
                >
                    {error}
                </p>

            }

            <br />

            <Link to="/login">

                Already have account?

            </Link>

        </div>

    );

};

export default Register;