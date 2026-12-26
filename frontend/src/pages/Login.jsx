import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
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
            const response = await API.post("accounts/login/", formData);

            localStorage.setItem("access_token", response.data.access);
            localStorage.setItem("refresh_token", response.data.refresh);

            navigate("/");

        } catch (error) {
            console.error(error);
            setError("Invalid username or password.");
        }
    };

    return (
        <div className="container auth-container">

            <div className="card p-4 shadow auth-card">

                <h2 className="text-center mb-4">Login</h2>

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
                        type="password"
                        name="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button className="btn btn-dark w-100" type="submit">
                        Login
                    </button>

                </form>

                <p className="text-center mt-3">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;