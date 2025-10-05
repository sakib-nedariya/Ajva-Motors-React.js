import React, { useState } from "react";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import "../../../assets/css/pages/admin/admin.css"

const API_URL = import.meta.env.VITE_API_URL;

const Login = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        // Clear field-specific error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.username.trim()) {
            newErrors.username = "Username is required";
        }
        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form before API call
        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const response = await axiosInstant.post(`${API_URL}/adminLogin`, formData, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            localStorage.setItem("isAdminLoggedIn", "true");
            localStorage.setItem("token", response.data.accessToken); // Save access token


            // Set token in axios default headers for future requests
            axiosInstant.defaults.headers.common["Authorization"] = `Bearer ${response.data.accessToken}`;

            navigate("/admin/brand");
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to login. Please try again.";
            setErrors({ general: errorMessage });
            console.error("Login error:", error);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="auth-login-container">
            <div className="auth-login-card">
                <div className="auth-login-header">
                    <h2 className="auth-login-title">Welcome Back</h2>
                    <p className="auth-login-subtitle">Please login to your account</p>
                </div>

                <form className="auth-login-form" onSubmit={handleSubmit}>
                    {errors.general && (
                        <span className="auth-error-text general-error">{errors.general}</span>
                    )}
                    <div className="auth-form-group">
                        <label className="auth-form-label">
                            Username <span className="auth-required-asterisk">*</span>
                        </label>
                        <div className="auth-input-wrapper">
                            <User className="auth-input-icon" size={18} />
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                placeholder="Enter your username"
                                className={`auth-form-input ${errors.username ? "auth-input-error" : ""}`}
                            />
                        </div>
                        {errors.username && (
                            <span className="auth-error-text">{errors.username}</span>
                        )}
                    </div>

                    <div className="auth-form-group">
                        <label className="auth-form-label">
                            Password <span className="auth-required-asterisk">*</span>
                        </label>
                        <div className="auth-input-wrapper">
                            <Lock className="auth-input-icon" size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter your password"
                                className={`auth-form-input ${errors.password ? "auth-input-error" : ""}`}
                            />
                            <button
                                type="button"
                                className="auth-password-toggle"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && (
                            <span className="auth-error-text">{errors.password}</span>
                        )}
                    </div>

                    <button type="submit" className="auth-login-btn">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
