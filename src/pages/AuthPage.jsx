import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './AuthPage.css';
import { showToast } from '../components/NotificationToast';

const AuthPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [shakingFields, setShakingFields] = useState({});

    const role = location.state?.role || 'nurse';

    const roleConfig = {
        nurse: { label: 'Nurse 👩‍⚕️', redirect: '/nurse/skill-setup', badge: 'badge-color-nurse' },
        doctor: { label: 'Doctor 👨‍⚕️', redirect: '/doctor-dashboard', badge: 'badge-color-doctor' },
        patient: { label: 'Patient 🧑', redirect: '/patient-dashboard', badge: 'badge-color-patient' },
        admin: { label: 'Admin 🧑‍💼', redirect: '/admin-dashboard', badge: 'badge-color-admin' }
    };

    const currentRole = roleConfig[role] || roleConfig['nurse'];

    const [formData, setFormData] = useState({
        fullName: '',
        hospitalId: '',
        department: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
        if (shakingFields[e.target.name]) {
            setShakingFields({ ...shakingFields, [e.target.name]: false });
        }
    };

    const validate = () => {
        let newErrors = {};
        let newShakes = {};

        if (isLogin) {
            if (!formData.hospitalId) { newErrors.hospitalId = 'Hospital ID is required'; newShakes.hospitalId = true; }
            if (!formData.password) { newErrors.password = 'Password is required'; newShakes.password = true; }
            else if (formData.password.length < 6) { newErrors.password = 'Password must be at least 6 characters'; newShakes.password = true; }
        } else {
            if (!formData.fullName) { newErrors.fullName = 'Full Name is required'; newShakes.fullName = true; }
            if (!formData.hospitalId) { newErrors.hospitalId = 'Hospital ID is required'; newShakes.hospitalId = true; }
            if (!formData.department) { newErrors.department = 'Department is required'; newShakes.department = true; }
            if (!formData.password) { newErrors.password = 'Password is required'; newShakes.password = true; }
            else if (formData.password.length < 6) { newErrors.password = 'Password must be at least 6 characters'; newShakes.password = true; }
            if (!formData.confirmPassword) { newErrors.confirmPassword = 'Confirm Password is required'; newShakes.confirmPassword = true; }
            if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
                newShakes.confirmPassword = true;
            }
        }
        setErrors(newErrors);
        setShakingFields(newShakes);

        // Auto-remove shake class after animation completes
        if (Object.keys(newShakes).length > 0) {
            setTimeout(() => {
                setShakingFields({});
            }, 500);
        }

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setIsLoading(true);
            showToast('info', 'Authenticating', '🔐 Logging you in...');
            // Fake loading spinner
            setTimeout(() => {
                setIsLoading(false);
                if (isLogin) {
                    localStorage.setItem('userRole', role);
                    localStorage.setItem('userName', 'Demo User');
                    navigate(currentRole.redirect);
                } else {
                    localStorage.setItem('userRole', role);
                    localStorage.setItem('userName', formData.fullName || 'Demo User');
                    navigate(currentRole.redirect);
                }
            }, 1500);
        }
    };

    const toggleMode = (mode) => {
        setIsLogin(mode);
        setErrors({}); // reset validation
    };

    const togglePassword = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword);
    };



    return (
        <div className="auth-page page-transition">
            <div className="auth-left">
                <div className="auth-nav">
                    <Link to="/" className="brand" style={{ color: 'white', textDecoration: 'none' }}>
                        Care Command AI<span className="teal-dot">.</span>
                    </Link>
                    <p>The intelligent clinical workspace.</p>
                </div>

                <div className="feature-pills">
                    <div className="feature-pill pill-1">🔒 HIPAA Compliant</div>
                    <div className="feature-pill pill-2">🤖 AI Powered</div>
                    <div className="feature-pill pill-3">⛓️ Blockchain Secured</div>
                </div>

                <div className="testimonial">
                    <div className="test-text">
                        "Care Command AI has completely transformed our shift handoffs. We save 40 minutes per shift and never miss a critical lab alert."
                    </div>
                    <div className="test-author">
                        <div className="test-avatar">SJ</div>
                        <div className="test-info">
                            <span className="test-name">Sarah Jenkins, RN</span>
                            <span className="test-role">ICU Charge Nurse</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-form-container">
                    <div className="role-badge">
                        <span style={{ marginRight: '6px' }} className={currentRole.badge}>●</span>
                        Accessing as {currentRole.label}
                    </div>

                    <h2 className="auth-header">
                        {isLogin ? 'Welcome back' : 'Create an account'}
                    </h2>
                    <div className="auth-sub">
                        {isLogin ? 'Enter your credentials to access the command center.' : 'Enter your details to register your clinical profile.'}
                    </div>

                    <div className={`auth-toggle ${isLogin ? 'is-login' : 'is-signup'}`}>
                        <div className="toggle-slider"></div>
                        <button
                            className={`toggle-btn ${isLogin ? 'active' : ''}`}
                            onClick={() => toggleMode(true)}
                            type="button"
                        >
                            Login
                        </button>
                        <button
                            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
                            onClick={() => toggleMode(false)}
                            type="button"
                        >
                            Signup
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>

                        <div className={`form-group expandable-field ${!isLogin ? 'expanded' : ''}`}>
                            <span className="input-icon">👤</span>
                            <input
                                type="text"
                                name="fullName"
                                className={`form-input ${shakingFields.fullName ? 'input-error' : ''}`}
                                placeholder=" "
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                            <label className="floating-label">Full Name</label>
                            {errors.fullName && <span className="auth-error-text">{errors.fullName}</span>}
                        </div>

                        <div className="form-group">
                            <span className="input-icon">🏥</span>
                            <input
                                type="text"
                                name="hospitalId"
                                className={`form-input ${shakingFields.hospitalId ? 'input-error' : ''}`}
                                placeholder=" "
                                value={formData.hospitalId}
                                onChange={handleChange}
                            />
                            <label className="floating-label">Hospital ID</label>
                            {errors.hospitalId && <span className="auth-error-text">{errors.hospitalId}</span>}
                        </div>

                        <div className={`form-group expandable-field ${!isLogin ? 'expanded' : ''}`}>
                            <span className="input-icon">🏢</span>
                            <input
                                type="text"
                                name="department"
                                className={`form-input ${shakingFields.department ? 'input-error' : ''}`}
                                placeholder=" "
                                value={formData.department}
                                onChange={handleChange}
                            />
                            <label className="floating-label">Department</label>
                            {errors.department && <span className="auth-error-text">{errors.department}</span>}
                        </div>

                        <div className="form-group">
                            <span className="input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className={`form-input ${shakingFields.password ? 'input-error' : ''}`}
                                placeholder=" "
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <label className="floating-label">Password</label>
                            <button className="password-toggle" onClick={togglePassword} type="button" tabIndex="-1">
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                            {errors.password && <span className="auth-error-text">{errors.password}</span>}
                        </div>

                        <div className={`form-group expandable-field ${!isLogin ? 'expanded' : ''}`}>
                            <span className="input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                className={`form-input ${shakingFields.confirmPassword ? 'input-error' : ''}`}
                                placeholder=" "
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                            <label className="floating-label">Confirm Password</label>
                            {errors.confirmPassword && <span className="auth-error-text">{errors.confirmPassword}</span>}
                        </div>

                        <button type="submit" className="submit-btn" disabled={isLoading}>
                            {isLoading ? (
                                <span className="spinner"></span>
                            ) : (
                                isLogin ? 'Secure Login' : 'Create Account'
                            )}
                        </button>

                        {isLogin && (
                            <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>
                                Forgot your Hospital ID? Contact Admin
                            </a>
                        )}

                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
