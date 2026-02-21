import React, { useState } from 'react';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import { useNavigate } from 'react-router-dom';
import './CareTimeline.css';
import { showToast } from '../../components/NotificationToast';

const CareTimeline = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');

    const events = [
        { id: 1, time: '08:00 AM', type: '🏥', title: 'Patient Admitted', desc: 'Raj Mehta admitted to ICU Ward, Room 101', person: 'Admin Staff', category: 'Alerts' },
        { id: 2, time: '08:30 AM', type: '👨‍⚕️', title: 'Doctor Assessment', desc: 'Dr. Sharma completed initial assessment', person: 'Dr. Sharma', category: 'Doctor Visits' },
        { id: 3, time: '09:00 AM', type: '💊', title: 'Medicine Given', desc: 'Antibiotic 500mg administered by Nurse Sarah', person: 'Sarah Johnson', category: 'Medicines' },
        { id: 4, time: '09:30 AM', type: '📊', title: 'Vitals Checked', desc: 'BP: 140/90, Pulse: 88, Temp: 98.6F', person: 'Sarah Johnson', category: 'Vitals' },
        { id: 5, time: '10:00 AM', type: '🩹', title: 'Wound Dressing', desc: 'Post-surgery wound dressed and secured', person: 'Sarah Johnson', category: 'All' },
        { id: 6, time: '11:00 AM', type: '👨‍⚕️', title: 'Doctor Visit', desc: 'Dr. Sharma reviewed recovery progress', person: 'Dr. Sharma', category: 'Doctor Visits' },
        { id: 7, time: '12:00 PM', type: '💉', title: 'IV Changed', desc: 'IV fluid bag replaced, flow rate adjusted', person: 'Sarah Johnson', category: 'Medicines' },
        { id: 8, time: '01:00 PM', type: '🍽️', title: 'Nutrition', desc: 'Liquid diet administered as per plan', person: 'Dietitian Mike', category: 'All' },
        { id: 9, time: '03:00 PM', type: '📊', title: 'Vitals Checked', desc: 'BP: 130/85, improving, Pulse: 82', person: 'Sarah Johnson', category: 'Vitals' },
        { id: 10, time: '04:00 PM', type: '🔔', title: 'Alert Raised', desc: 'Slight fever detected, Doctor notified', person: 'System', category: 'Alerts' }
    ];

    const filteredEvents = filter === 'All' ? events : events.filter(e => e.category === filter);

    return (
        <div className="nurse-layout">
            <NurseSidebar />
            <main className="main-content">
                <div className="patient-header-card compact">
                    <div className="patient-header-info">
                        <div className="avatar-xl">RM</div>
                        <div className="details">
                            <h1>Raj Mehta</h1>
                            <p>ID: P001 | Room 101 | Age: 45 | Blood: O+ | Dr. Sharma</p>
                            <div className="status-tags">
                                <span className="condition">Post Surgery - Day 2</span>
                                <span className="priority pulsing">CRITICAL</span>
                            </div>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button className="btn-outline-gray" onClick={() => navigate('/nurse/patient-missions')}>Back to Missions</button>
                        <button className="btn-outline-gray" onClick={() => navigate('/nurse-dashboard')}>Dashboard</button>
                    </div>
                </div>

                <section className="blockchain-badge">
                    <div className="blockchain-info">
                        <h2>⛓️ Blockchain Secured Timeline</h2>
                        <p>All records are immutable and tamper-proof</p>
                    </div>
                    <div className="blockchain-meta">
                        <span className="verified-badge">✓ Chain Integrity Verified</span>
                        <span className="hash-display">Last Block: #a3f9...2c8e</span>
                        <button className="btn-primary" style={{ marginLeft: '15px' }} onClick={() => showToast('success', 'Export Started', 'Exporting... ✅')}>Export Timeline Report</button>
                    </div>
                </section>

                <section className="timeline-section">
                    <div className="timeline-filters">
                        {['All', 'Medicines', 'Vitals', 'Doctor Visits', 'Alerts'].map(btn => (
                            <button
                                key={btn}
                                className={`filter-btn ${filter === btn ? 'active' : ''}`}
                                onClick={() => setFilter(btn)}
                            >
                                {btn}
                            </button>
                        ))}
                    </div>

                    <div className="timeline-container">
                        <div className="timeline-line"></div>
                        {filteredEvents.map((event, index) => (
                            <div key={event.id} className={`timeline-event ${index % 2 === 0 ? 'left' : 'right'} slide-up`} style={{ animationFillMode: 'both', animationDelay: `${index * 0.15}s` }}>
                                <div className="event-icon">{event.type}</div>
                                <div className="event-content">
                                    <div className="event-time">{event.time}</div>
                                    <h3>{event.title}</h3>
                                    <p>{event.desc}</p>
                                    <div className="event-footer">
                                        <span className="person">{event.person}</span>
                                        <span className="block-verified">✓ Verified</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default CareTimeline;
