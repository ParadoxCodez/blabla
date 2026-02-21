import React, { useState, useEffect } from 'react';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import { useNavigate } from 'react-router-dom';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showReassignModal, setShowReassignModal] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const stats = [
        { label: 'Total Patients', value: 8, icon: '👥', color: 'blue' },
        { label: 'Critical Cases', value: 3, icon: '🚨', color: 'red', pulsing: true },
        { label: 'Scheduled Visits', value: 5, icon: '📅', color: 'orange' },
        { label: 'Treatments Updated Today', value: 6, icon: '✅', color: 'green' },
    ];

    const patients = [
        { id: 'P001', name: 'Raj Mehta', room: '101', diagnosis: 'Post Surgery', priority: 'CRITICAL', lastVisited: '2h ago', nurse: 'Sarah J.', status: 'red' },
        { id: 'P002', name: 'Priya Shah', room: '102', diagnosis: 'Cardiac Arrest Recovery', priority: 'CRITICAL', lastVisited: '1h ago', nurse: 'Meena K.', status: 'red' },
        { id: 'P003', name: 'Amit Patel', room: '103', diagnosis: 'Pneumonia', priority: 'MODERATE', lastVisited: '3h ago', nurse: 'Ravi S.', status: 'orange' },
        { id: 'P004', name: 'Sunita Roy', room: '104', diagnosis: 'Diabetes Type 2', priority: 'MODERATE', lastVisited: '4h ago', nurse: 'Sarah J.', status: 'orange' },
        { id: 'P005', name: 'Karan Singh', room: '105', diagnosis: 'Fracture Recovery', priority: 'STABLE', lastVisited: '5h ago', nurse: 'Meena K.', status: 'green' },
        { id: 'P006', name: 'Meera Joshi', room: '106', diagnosis: 'Post Recovery', priority: 'STABLE', lastVisited: '6h ago', nurse: 'Ravi S.', status: 'green' },
    ];

    const schedule = [
        { time: '10:00 AM', patient: 'Raj Mehta', purpose: 'ICU Round', color: 'red' },
        { time: '11:00 AM', patient: 'Priya Shah', purpose: 'Cardiac Check', color: 'red' },
        { time: '12:00 PM', patient: 'Amit Patel', purpose: 'Follow Up', color: 'orange' },
        { time: '02:00 PM', patient: 'Surgery Consultation', purpose: '', color: 'blue' },
        { time: '04:00 PM', patient: 'Department Meeting', purpose: '', color: 'gray' },
    ];

    const nurses = [
        { name: 'Sarah Johnson', load: 68, color: 'orange' },
        { name: 'Meena Kumar', load: 45, color: 'green' },
        { name: 'Ravi Singh', load: 82, color: 'red', warning: true },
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
        <div className="doctor-layout">
            <DoctorSidebar />
            <main className="main-content">
                <header className="top-bar">
                    <div className="greeting">
                        <h1>Good Morning, Dr. Sharma 👋</h1>
                        <p>{currentDate} | {formatTime(currentTime)}</p>
                    </div>
                    <div className="top-actions">
                        <button className="btn-primary" onClick={() => navigate('/shift-handoff')}>Generate Handoff Summary</button>
                        <div className="notification-bell">
                            🔔
                            <span className="badge">5</span>
                        </div>
                    </div>
                </header>

                <div className="critical-alerts-banner">
                    <div className="banner-content">
                        <span className="warning-icon">⚠️</span>
                        <div className="banner-text">
                            <strong>2 patients require immediate attention</strong>
                            <div className="patient-chips">
                                <span className="chip">Raj Mehta - BP Critical</span>
                                <span className="chip">Priya Shah - Oxygen Low</span>
                            </div>
                        </div>
                    </div>
                    <button className="btn-white">View All Alerts</button>
                </div>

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
                            <h2>My Patients</h2>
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

                        <div className="doctor-patient-list">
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
                                            <span className="diagnosis-tag">{patient.diagnosis}</span>
                                        </div>
                                    </div>

                                    <div className="visit-info">
                                        <span className="last-visited">Last: {patient.lastVisited}</span>
                                        <div className="nurse-assigned">
                                            <div className="nurse-avatar-small">{getInitials(patient.nurse)}</div>
                                            {patient.nurse}
                                        </div>
                                    </div>

                                    <div className={`priority-badge priority-${patient.priority.toLowerCase()}`}>
                                        {patient.priority}
                                    </div>

                                    <div className="action-buttons">
                                        <button
                                            className="btn-outline-teal"
                                            onClick={() => navigate('/doctor/patient-details')}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            className="btn-primary"
                                            onClick={() => navigate('/doctor/update-treatment')}
                                        >
                                            Update Plan
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <aside className="dashboard-widgets">
                        <div className="widget schedule-widget">
                            <h3>Today's Schedule</h3>
                            <div className="timeline-list">
                                {schedule.map((item, idx) => (
                                    <div key={idx} className="schedule-item">
                                        <div className={`time-badge bg-${item.color}`}>{item.time}</div>
                                        <div className="schedule-details">
                                            <strong>{item.patient}</strong>
                                            {item.purpose && <span> - {item.purpose}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="widget workload-widget">
                            <h3>Nurse Workload Overview</h3>
                            <div className="nurses-list">
                                {nurses.map((nurse, idx) => (
                                    <div key={idx} className="nurse-load-item">
                                        <div className="load-header">
                                            <span>{nurse.name}</span>
                                            <span className={nurse.warning ? 'warning-text' : ''}>
                                                {nurse.load}% {nurse.warning && '⚠️'}
                                            </span>
                                        </div>
                                        <div className="load-bar-container">
                                            <div
                                                className={`load-bar bg-${nurse.color}`}
                                                style={{ width: `${nurse.load}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn-secondary mt-15 w-100" onClick={() => setShowReassignModal(true)}>Reassign Tasks</button>
                        </div>
                    </aside>
                </div>
                {showReassignModal && (
                    <div className="cancel-modal-overlay">
                        <div className="cancel-modal slide-up">
                            <h2>Reassign Nurse Tasks</h2>
                            <p>Ravi Singh is currently overloaded. Select a nurse to reassign tasks to.</p>
                            <select className="form-input mt-15 mb-15 w-100">
                                <option>Meena Kumar (Load: 45%)</option>
                                <option>Sarah Johnson (Load: 68%)</option>
                            </select>
                            <div className="modal-actions">
                                <button className="btn-outline-gray" onClick={() => setShowReassignModal(false)}>Cancel</button>
                                <button className="btn-primary" onClick={() => setShowReassignModal(false)}>Confirm Reassignment</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default DoctorDashboard;
