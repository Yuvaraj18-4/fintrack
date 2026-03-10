import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Login.css";

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (isLogin) {
            const res = login(email, password);
            if (res.success) {
                navigate("/");
            } else {
                setError(res.message);
            }
        } else {
            if (!name) {
                setError("Name is required");
                return;
            }
            const res = register(name, email, password);
            if (res.success) {
                navigate("/");
            } else {
                setError(res.message);
            }
        }
    };

    return (
        <div className="login-page">
            <div className="login-card glass">
                <div className="login-header text-center">
                    <div className="brand-icon-large">F</div>
                    <h2>{isLogin ? "Welcome Back" : "Join FinTrack"}</h2>
                    <p className="text-muted">
                        {isLogin
                            ? "Manage your wealth with precision."
                            : "Start your journey to financial freedom."}
                    </p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group mb-3">
                            <label>Full Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Alex Johnson"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    )}
                    <div className="form-group mb-3">
                        <label>Email Address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="alex@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group mb-4">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

                    <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                        {isLogin ? "Log In" : "Create Account"}
                    </button>

                    <div className="text-center">
                        <span className="text-muted">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                        </span>
                        <button
                            type="button"
                            className="btn btn-link p-0 text-decoration-none"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError("");
                            }}
                        >
                            {isLogin ? "Sign Up" : "Log In"}
                        </button>
                    </div>
                </form>
            </div>

            <div className="login-bg-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
            </div>
        </div>
    );
};

export default Login;
