import React, { useState, useEffect } from 'react';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import { useNavigate } from 'react-router-dom';
import './NurseDashboard.css';

const NurseDashboard = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [shiftSeconds, setShiftSeconds] = useState(0);

    useEffect(() => {
        const timerObj = setInterval(() => {
            setCurrentTime(new Date());
            setShiftSeconds(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timerObj);
    }, []);

    const formatShiftTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const stats = [
        { label: 'Total Patients', value: 12, icon: '👥', color: 'blue' },
        { label: 'Pending Missions', value: 5, icon: '📋', color: 'orange' },
        { label: 'Completed Today', value: 8, icon: '✅', color: 'green' },
        { label: 'Active Alerts', value: 2, icon: '🚨', color: 'red', pulsing: true },
    ];

    const patients = [
        { id: 'P001', name: 'Raj Mehta', room: '101', condition: 'Post Surgery', priority: 'CRITICAL', missions: 3, status: 'red' },
        { id: 'P002', name: 'Priya Shah', room: '102', condition: 'Cardiac', priority: 'CRITICAL', missions: 2, status: 'red' },
        { id: 'P003', name: 'Amit Patel', room: '103', condition: 'Pneumonia', priority: 'MODERATE', missions: 4, status: 'orange' },
        { id: 'P004', name: 'Sunita Roy', room: '104', condition: 'Diabetes', priority: 'MODERATE', missions: 1, status: 'orange' },
        { id: 'P005', name: 'Karan Singh', room: '105', condition: 'Fracture', priority: 'STABLE', missions: 2, status: 'green' },
        { id: 'P006', name: 'Meera Joshi', room: '106', condition: 'Recovery', priority: 'STABLE', missions: 1, status: 'green' },
    ];

    const filteredPatients = patients.filter(p => {
        if (filter !== 'All' && p.priority !== filter.toUpperCase()) return false;
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('');
    };

    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="nurse-layout">
            <NurseSidebar />
            <main className="main-content">
                <header className="top-bar">
                    <div className="greeting">
                        <h1>Good Morning, Sarah 👋</h1>
                        <p>{currentDate} | Shift Duration: <span style={{ color: 'var(--accent-teal)', fontWeight: 'bold' }}>{formatShiftTime(shiftSeconds)}</span></p>
                    </div>
                    <div className="top-actions">
                        <button className="btn-outlined" onClick={() => navigate('/nurse/qr-scanner')}>📱 QR Scanner</button>
                        <button className="btn-primary" onClick={() => navigate('/shift-handoff')}>Generate Handoff Summary</button>
                        <div className="notification-bell">
                            🔔
                            <span className="badge">3</span>
                        </div>
                    </div>
                </header>

                <div className="stats-row">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="stat-card">
                            <div className={`stat-icon ${stat.color} ${stat.pulsing ? 'pulsing' : ''}`}>
                                {stat.icon}
                            </div>
                            <div className="stat-info">
                                <h2>{stat.value}</h2>
                                <p>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="dashboard-grid">
                    <section className="patient-list-section">
                        <div className="section-header">
                            <h2>My Patients Today</h2>
                            <div className="search-bar">
                                <span className="search-icon">🔍</span>
                                <input
                                    type="text"
                                    placeholder="Search patients..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="filter-tabs">
                            {['All', 'Critical', 'Moderate', 'Stable'].map(tab => (
                                <button
                                    key={tab}
                                    className={`tab ${filter === tab ? 'active' : ''}`}
                                    onClick={() => setFilter(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="patient-list">
                            {filteredPatients.map(patient => (
                                <div key={patient.id} className="patient-row">
                                    <div className={`status-dot ${patient.status}`}></div>
                                    <div className={`patient-avatar bg-${patient.status}`}>
                                        {getInitials(patient.name)}
                                    </div>
                                    <div className="patient-details">
                                        <h3>{patient.name} <span className="patient-id">{patient.id}</span></h3>
                                        <div className="tags">
                                            <span className="room-badge">Room {patient.room}</span>
                                            <span className="condition-tag">{patient.condition}</span>
                                        </div>
                                    </div>
                                    <div className={`priority-badge priority-${patient.priority.toLowerCase()}`}>
                                        {patient.priority}
                                    </div>
                                    <div className="mission-count">
                                        {patient.missions} missions
                                    </div>
                                    <button
                                        className="btn-outline-teal"
                                        onClick={() => navigate('/nurse/patient-missions')}
                                    >
                                        View Missions
                                    </button>
                                    <button
                                        className="btn-icon"
                                        onClick={() => navigate('/nurse/qr-scanner')}
                                        title="Scan QR Code"
                                    >📱</button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <aside className="dashboard-widgets">
                        <div className="widget cognitive-load-widget">
                            <h3>🧠 Your Cognitive Load</h3>
                            <div className="load-bar-container">
                                <div className="load-bar" style={{ width: '68%', backgroundColor: '#ffcc00' }}></div>
                            </div>
                            <p className="load-status">Moderate Load - Consider requesting help</p>
                            <div className="fake-chart">
                                <div className="bar" style={{ height: '30%' }}></div>
                                <div className="bar" style={{ height: '45%' }}></div>
                                <div className="bar" style={{ height: '60%' }}></div>
                                <div className="bar" style={{ height: '75%' }}></div>
                                <div className="bar" style={{ height: '68%' }}></div>
                                <div className="bar" style={{ height: '50%' }}></div>
                            </div>
                            <button className="btn-secondary help-btn" onClick={() => navigate('/nurse/help-request')}>Request Help</button>
                        </div>

                        <div className="widget alerts-widget">
                            <h3>Recent Alerts</h3>
                            <div className="alert-list">
                                <div className="alert-item red">
                                    <span className="dot">🔴</span>
                                    <div className="alert-text">
                                        <strong>Raj Mehta - BP critically high</strong>
                                        <span>5 mins ago</span>
                                    </div>
                                </div>
                                <div className="alert-item yellow">
                                    <span className="dot">🟡</span>
                                    <div className="alert-text">
                                        <strong>Amit Patel - Medicine due in 10 mins</strong>
                                        <span>12 mins ago</span>
                                    </div>
                                </div>
                                <div className="alert-item green">
                                    <span className="dot">🟢</span>
                                    <div className="alert-text">
                                        <strong>Karan Singh - Vitals stable</strong>
                                        <span>20 mins ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default NurseDashboard;
