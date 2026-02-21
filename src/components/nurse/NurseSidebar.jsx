import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './NurseSidebar.css';

const NurseSidebar = () => {
    const navigate = useNavigate();
    const [shiftTime, setShiftTime] = useState(15795); // 04:23:15 in seconds

    useEffect(() => {
        const timer = setInterval(() => {
            setShiftTime(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const menuItems = [
        { name: 'Dashboard', icon: '🏠', path: '/nurse-dashboard' },
        { name: 'My Patients', icon: '👥', path: '/nurse-dashboard' },
        { name: 'Missions', icon: '📋', path: '/nurse/patient-missions' },
        { name: 'Care Timeline', icon: '⏱️', path: '/nurse/care-timeline' },
        { name: 'Request Help', icon: '🤝', path: '/nurse/help-request' },
        { name: 'QR Scanner', icon: '📱', path: '/nurse/qr-scanner' },
        { name: 'My Workload', icon: '🧠', path: '/nurse-dashboard' },
        { name: 'Alerts', icon: '🔔', path: '/nurse-dashboard' },
        { name: 'Relief Break', icon: '😌', path: '/relief-break' },
    ];

    return (
        <aside className="nurse-sidebar">
            <div className="sidebar-top">
                <h2 className="sidebar-logo">Care Command AI</h2>

                <div className="nurse-profile">
                    <div className="avatar-circle">SJ</div>
                    <div className="profile-info">
                        <h3 className="nurse-name">Sarah Johnson</h3>
                        <span className="role-badge">Senior Nurse 👩‍⚕️</span>
                        <span className="department">ICU Ward</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive && item.path.startsWith('/nurse') ? "nav-link active" : "nav-link"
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
                <div className="shift-timer">
                    Shift Time: {formatTime(shiftTime)}
                </div>
                <button className="emergency-button" onClick={() => navigate('/emergency')}>
                    🚨 EMERGENCY
                </button>
            </div>
        </aside>
    );
};

export default NurseSidebar;
