import React from 'react';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import { useNavigate } from 'react-router-dom';
import './PatientDetailsPage.css';

const PatientDetailsPage = () => {
    const navigate = useNavigate();

    const vitals = [
        { label: 'Heart Rate', value: '92 bpm', icon: '❤️', status: 'normal', desc: '60-100 bpm normal' },
        { label: 'Blood Pressure', value: '145/95 mmHg', icon: '🩸', status: 'critical', desc: 'Above normal (<120/80)' },
        { label: 'Temperature', value: '99.1°F', icon: '🌡️', status: 'warning', desc: 'Slightly elevated' },
        { label: 'Oxygen Saturation', value: '96%', icon: '💨', status: 'normal', desc: '95-100% normal' },
    ];

    const medications = [
        { name: 'Amoxicillin 500mg', instructions: 'Every 8 hours' },
        { name: 'Paracetamol 650mg', instructions: 'As needed' },
        { name: 'IV Saline', instructions: 'Continuous' },
    ];

    const missions = [
        { id: 1, title: 'Check BP', status: 'Completed', completed: true },
        { id: 2, title: 'Give Antibiotic', status: 'In Progress', progress: true },
        { id: 3, title: 'Change IV', status: 'Pending', pending: true },
        { id: 4, title: 'Monitoring', status: 'Completed', completed: true },
    ];

    return (
        <div className="doctor-layout">
            <DoctorSidebar />
            <main className="main-content">
                <div className="patient-full-profile">
                    <div className="profile-top">
                        <div className="profile-left">
                            <div className="avatar-huge">RM</div>
                            <div className="profile-details">
                                <h1>Raj Mehta</h1>
                                <p className="demographics">45 yrs • Male • O+</p>
                                <div className="hospital-details">
                                    <span>Room 101, ICU Ward</span>
                                    <span>Admitted: Oct 24, 2023</span>
                                </div>
                                <div className="diagnosis-info">
                                    <strong>Primary:</strong> Post Surgery Complications
                                    <br />
                                    <strong>Secondary:</strong> Hypertension
                                </div>
                                <div className="staff-info">
                                    <strong>Assigned Nurse:</strong> Sarah Johnson
                                </div>
                                <div className="insurance-info">
                                    Policy: HDFC ERGO #1928374
                                </div>
                            </div>
                        </div>
                        <div className="profile-right">
                            <div className="priority-pulse critical">CRITICAL</div>
                            <div className="profile-actions">
                                <button className="btn-primary" onClick={() => navigate('/doctor/update-treatment')}>Update Treatment Plan</button>
                                <button className="btn-outline-teal" onClick={() => navigate('/nurse/care-timeline')}>View Timeline</button>
                                <button className="btn-outline-gray" onClick={() => navigate('/doctor-dashboard')}>Back</button>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="vitals-section">
                    <h3>Current Vitals</h3>
                    <div className="vitals-grid">
                        {vitals.map((vital, idx) => (
                            <div key={idx} className={`vital-card ${vital.status}`}>
                                <div className="vital-header">
                                    <span className="vital-icon">{vital.icon}</span>
                                    <span className="vital-label">{vital.label}</span>
                                </div>
                                <h2 className="vital-value">{vital.value}</h2>
                                <div className={`sparkline ${vital.status}`}>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                </div>
                                <p className="vital-desc">{vital.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="details-grid">
                    <section className="treatment-card">
                        <div className="card-header">
                            <h3>Active Treatment Plan</h3>
                            <button className="btn-text" onClick={() => navigate('/doctor/update-treatment')}>Edit Plan ✏️</button>
                        </div>

                        <div className="doctor-notes">
                            <strong>Clinical Notes:</strong>
                            <p>Patient recovering from appendectomy. BP is fluctuating, need to monitor closely. Continue current antibiotic course. Introduce liquid diet if tolerated.</p>
                        </div>

                        <div className="medications-list">
                            <strong>Current Medications:</strong>
                            <ul>
                                {medications.map((med, idx) => (
                                    <li key={idx}>
                                        <span className="med-name">{med.name}</span>
                                        <span className="med-inst">{med.instructions}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="nurse-instructions">
                            <strong>Nursing Instructions:</strong>
                            <ul>
                                <li>Check BP every 2 hours</li>
                                <li>Monitor incision site for infection</li>
                                <li>Ensure strict bed rest</li>
                            </ul>
                        </div>

                        <div className="last-updated">
                            Last updated: Today, 08:30 AM by Dr. Sharma
                        </div>
                    </section>

                    <aside className="side-widgets">
                        <div className="widget mission-status">
                            <h3>Nurse Mission Status</h3>
                            <div className="overall-progress">
                                <div className="progress-bar-container">
                                    <div className="progress-bar" style={{ width: '50%' }}></div>
                                </div>
                                <span className="progress-text">50% Complete</span>
                            </div>
                            <ul className="mission-list">
                                {missions.map(mission => (
                                    <li key={mission.id}>
                                        <span className={`mission-icon ${mission.status.replace(' ', '-').toLowerCase()}`}>
                                            {mission.completed && '✅'}
                                            {mission.progress && '🔄'}
                                            {mission.pending && '⏳'}
                                        </span>
                                        <span className="mission-title">{mission.title}</span>
                                        <span className={`badge ${mission.status.replace(' ', '-').toLowerCase()}`}>{mission.status}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="widget timeline-preview">
                            <h3>Care Twin Timeline</h3>
                            <div className="mini-timeline">
                                <div className="mini-event">
                                    <span className="dot"></span>
                                    <p>10:00 AM - Wound Dressing (Nurse Sarah)</p>
                                </div>
                                <div className="mini-event">
                                    <span className="dot"></span>
                                    <p>09:30 AM - Vitals Checked (BP 145/95)</p>
                                </div>
                                <div className="mini-event">
                                    <span className="dot"></span>
                                    <p>09:00 AM - Antibiotic Given</p>
                                </div>
                                <div className="mini-event">
                                    <span className="dot"></span>
                                    <p>08:30 AM - Doctor Assessment (Dr. Sharma)</p>
                                </div>
                            </div>
                            <button className="btn-outline-teal full-width mt-10" onClick={() => navigate('/nurse/care-timeline')}>View Full Timeline</button>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default PatientDetailsPage;
