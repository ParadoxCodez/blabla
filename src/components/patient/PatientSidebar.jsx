import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './PatientSidebar.css';

const PatientSidebar = () => {
    const navigate = useNavigate();

    const menuItems = [
        { name: 'My Dashboard', icon: '🏠', path: '/patient-dashboard' },
        { name: 'My Care Plan', icon: '📋', path: '/patient-dashboard' },
        { name: 'My Timeline', icon: '⏱️', path: '/patient/timeline' },
        { name: 'Medications', icon: '💊', path: '/patient-dashboard' },
        { name: 'My Doctor', icon: '👨‍⚕️', path: '/patient-dashboard' },
        { name: 'Notifications', icon: '🔔', path: '/patient-dashboard' },
    ];

    return (
        <aside className="patient-sidebar">
            <div className="sidebar-top">
                <h2 className="sidebar-logo">Care Command AI</h2>

                <div className="patient-profile">
                    <div className="avatar-circle">RM</div>
                    <div className="profile-info">
                        <h3 className="patient-name">Raj Mehta</h3>
                        <span className="patient-id">ID: P001</span>
                        <span className="room-ward">Room 101 | ICU Ward</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive && item.path.startsWith('/patient') ? "nav-link active" : "nav-link"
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
                <button className="help-button">
                    Need Help? 🆘
                </button>
            </div>
        </aside>
    );
};

export default PatientSidebar;
