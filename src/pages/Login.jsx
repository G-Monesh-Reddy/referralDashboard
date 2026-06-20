import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = Cookies.get("jwt_token");
        if (token) {
            navigate("/", { replace: true });
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                },
            );

            const responseJson = await response.json();
            console.log(responseJson);

            if (response.ok && responseJson.data?.token) {
                Cookies.set("jwt_token", responseJson.data.token);
                navigate("/");
            } else {
                setError(responseJson.message || "Invalid email or password");
            }
        } catch (err) {
            setError("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-card">
                <h1 className="login-brand-title">Go Business</h1>
                <p className="login-tagline">
                    Sign in to open your referral dashboard.
                </p>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="Email" className="form-label">
                            Email
                        </label>
                        <input
                            type="text"
                            id="Email"
                            className="form-input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="Password" className="form-label">
                            Password
                        </label>
                        <input
                            type="Password"
                            id="Password"
                            placeholder=""
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn-signin">
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>
                {error && (
                    <div className="login-error-alert" role="alert">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
