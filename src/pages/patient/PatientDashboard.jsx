import React from 'react';
import PatientSidebar from '../../components/patient/PatientSidebar';
import './PatientDashboard.css';

const PatientDashboard = () => {
    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    const schedule = [
        { time: '09:00 AM', task: 'BP Check', status: 'Completed', details: 'Completed by Nurse Sarah', icon: '✅' },
        { time: '10:00 AM', task: 'Antibiotic Given', status: 'Completed', details: 'Completed', icon: '✅' },
        { time: '11:00 AM', task: 'IV Fluid Change', status: 'In Progress', details: 'In Progress', icon: '🔄' },
        { time: '02:00 PM', task: 'Doctor Visit', status: 'Upcoming', details: 'Upcoming', icon: '⏳' },
        { time: '04:00 PM', task: 'Wound Dressing', status: 'Upcoming', details: 'Upcoming', icon: '⏳' }
    ];

    const medications = [
        { name: 'Amoxicillin 500mg', instruction: 'Every 8 hours', nextDose: '2:00 PM', icon: '💊', color: 'blue' },
        { name: 'Paracetamol 650mg', instruction: 'As needed', nextDose: '-', icon: '💊', color: 'orange' },
        { name: 'IV Saline', instruction: 'Continuous drip', nextDose: '-', icon: '💉', color: 'green' }
    ];

    const notifications = [
        { text: 'Your BP has improved since yesterday', color: 'green', icon: '🟢' },
        { text: 'Dr. Sharma updated your treatment plan', color: 'blue', icon: '🔵' },
        { text: 'Medicine due in 30 minutes', color: 'yellow', icon: '🟡' }
    ];

    return (
        <div className="patient-layout">
            <PatientSidebar />
            <main className="main-content">

                <header className="patient-top-bar">
                    <div className="patient-greeting">
                        <h1>Hello, Raj 👋 Here's your care update</h1>
                        <p>{currentDate} | <strong>Day 2 of Recovery</strong></p>
                    </div>
                </header>

                <section className="health-status-card">
                    <div className="health-header">
                        <div>
                            <h2>Current Condition</h2>
                            <p className="condition-text">Post Surgery - Recovering Well</p>
                        </div>
                        <div className="status-badge priority-moderate">MODERATE</div>
                    </div>

                    <div className="pulse-animation-container">
                        <svg className="pulse-line" viewBox="0 0 100 20" preserveAspectRatio="none">
                            <path d="M0 10 L40 10 L45 0 L55 20 L60 10 L100 10" />
                        </svg>
                    </div>

                    <p className="vitals-message">Your vitals are improving steadily 📈</p>

                    <div className="mini-vitals-row">
                        <div className="mini-vital"><span className="icon">❤️</span> 88 bpm</div>
                        <div className="mini-vital"><span className="icon">🩸</span> 130/85</div>
                        <div className="mini-vital"><span className="icon">🌡️</span> 98.6°F</div>
                        <div className="mini-vital"><span className="icon">💨</span> 97%</div>
                    </div>
                </section>

                <div className="patient-grid">
                    <div className="grid-left">
                        <section className="patient-card">
                            <h3>Today's Care Schedule</h3>
                            <div className="patient-progress-container">
                                <span className="progress-text">3 of 5 tasks completed today</span>
                                <div className="progress-bar-bg">
                                    <div className="progress-bar-fill" style={{ width: '60%' }}></div>
                                </div>
                            </div>

                            <div className="care-timeline">
                                {schedule.map((item, idx) => (
                                    <div key={idx} className="care-item">
                                        <span className="care-icon">{item.icon}</span>
                                        <div className="care-details">
                                            <strong>{item.time} - {item.task}</strong>
                                            <p className={`status-text ${item.status.replace(' ', '-').toLowerCase()}`}>
                                                {item.details}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="patient-card">
                            <h3>My Medications</h3>
                            <div className="medications-list">
                                {medications.map((med, idx) => (
                                    <div key={idx} className="patient-med-card">
                                        <div className={`med-icon bg-${med.color}`}>{med.icon}</div>
                                        <div className="med-info">
                                            <strong>{med.name}</strong>
                                            <p>{med.instruction}</p>
                                        </div>
                                        <div className="next-dose">
                                            <span>Next dose:</span>
                                            <strong>{med.nextDose}</strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="grid-right">
                        <section className="patient-card">
                            <h3>Your Care Team</h3>

                            <div className="team-member">
                                <div className="team-avatar bg-blue">AS</div>
                                <div className="team-info">
                                    <strong>Dr. Arjun Sharma</strong>
                                    <span className="role">Cardiologist</span>
                                    <span className="status-note text-blue">Next Visit: 2:00 PM Today</span>
                                </div>
                            </div>

                            <div className="team-member">
                                <div className="team-avatar bg-teal">SJ</div>
                                <div className="team-info">
                                    <strong>Sarah Johnson</strong>
                                    <span className="role">Senior Nurse</span>
                                    <span className="status-note text-green">On duty until 8:00 PM</span>
                                </div>
                            </div>
                        </section>

                        <section className="patient-card">
                            <h3>Recent Notifications</h3>
                            <div className="notifications-list">
                                {notifications.map((notif, idx) => (
                                    <div key={idx} className="notif-card">
                                        <span className="notif-icon">{notif.icon}</span>
                                        <p>{notif.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default PatientDashboard;
