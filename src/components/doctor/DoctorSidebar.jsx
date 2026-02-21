import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './DoctorSidebar.css';

const DoctorSidebar = () => {
    const navigate = useNavigate();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    const menuItems = [
        { name: 'Dashboard', icon: '🏠', path: '/doctor-dashboard' },
        { name: 'My Patients', icon: '👥', path: '/doctor-dashboard' },
        { name: 'Treatment Plans', icon: '📋', path: '/doctor/update-treatment' },
        { name: 'Patient Analytics', icon: '📊', path: '/doctor/patient-details' },
        { name: 'Alerts & Notifications', icon: '🔔', path: '/doctor-dashboard' },
        { name: 'Nurse Assignments', icon: '👩‍⚕️', path: '/admin/nurses' },
        { name: 'Shift Handoff', icon: '📝', path: '/shift-handoff' },
    ];

    return (
        <aside className="doctor-sidebar">
            <div className="sidebar-top">
                <h2 className="sidebar-logo">Care Command AI</h2>

                <div className="doctor-profile">
                    <div className="avatar-circle">AS</div>
                    <div className="profile-info">
                        <h3 className="doctor-name">Dr. Arjun Sharma</h3>
                        <span className="role-badge">Senior Doctor 👨‍⚕️</span>
                        <span className="specialization">Cardiology & ICU</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive && item.path.startsWith('/doctor') ? "nav-link active" : "nav-link"
                            }
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.name}
                        </NavLink>
                    ))}
                    <div className="nav-link logout" onClick={() => { localStorage.clear(); navigate('/'); }}>
                        <span className="nav-icon">🚪</span>
                        Logout
                    </div>
                </nav>
            </div>

            <div className="sidebar-bottom">
                <div className="live-clock">
                    <div className="clock-date">{formatDate(currentTime)}</div>
                    <div className="clock-time">{formatTime(currentTime)}</div>
                </div>
                <button className="emergency-button" onClick={() => navigate('/emergency')}>
                    🚨 EMERGENCY
                </button>
            </div>
        </aside>
    );
};

export default DoctorSidebar;
