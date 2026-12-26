import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await API.post("accounts/register/", formData);

            alert("Registration successful! Please login.");

            navigate("/login");

        } catch (error) {
            console.error(error);
            setError(
                JSON.stringify(error.response?.data || "Registration failed.")
            );
        }
    };

    return (
        <div className="container auth-container">

            <div className="card p-4 shadow auth-card">

                <h2 className="text-center mb-4">Create Account</h2>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="username"
                        className="form-control mb-3"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        className="form-control mb-3"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button className="btn btn-dark w-100" type="submit">
                        Register
                    </button>

                </form>

                <p className="text-center mt-3">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;