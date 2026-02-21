import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = () => {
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
        { name: 'Dashboard', icon: '🏠', path: '/admin-dashboard' },
        { name: 'Nurse Management', icon: '👩‍⚕️', path: '/admin/nurses' },
        { name: 'Doctor Management', icon: '👨‍⚕️', path: '/admin-dashboard' },
        { name: 'Ward Overview', icon: '🏥', path: '/admin-dashboard' },
        { name: 'Analytics', icon: '📊', path: '/admin-dashboard' },
        { name: 'System Settings', icon: '⚙️', path: '/admin-dashboard' },
    ];

    return (
        <aside className="admin-sidebar">
            <div className="sidebar-top">
                <h2 className="sidebar-logo">Care Command AI</h2>

                <div className="admin-profile">
                    <div className="avatar-circle">AK</div>
                    <div className="profile-info">
                        <h3 className="admin-name">Admin Kumar</h3>
                        <span className="role-badge">Hospital Administrator 🧑‍💼</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive && item.path.startsWith('/admin') ? "nav-link active" : "nav-link"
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
            </div>
        </aside>
    );
};

export default AdminSidebar;
