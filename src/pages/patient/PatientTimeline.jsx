import React from 'react';
import PatientSidebar from '../../components/patient/PatientSidebar';
import './PatientTimeline.css';

const PatientTimeline = () => {
    const events = [
        { id: 1, date: 'Jan 15, 8:00 AM', type: '🏥', text: 'You were admitted to ICU Ward', person: 'Admin Staff' },
        { id: 2, date: 'Jan 15, 8:30 AM', type: '👨‍⚕️', text: 'Dr. Sharma completed your checkup', person: 'Dr. Sharma' },
        { id: 3, date: 'Jan 15, 9:00 AM', type: '💊', text: 'Your first antibiotic dose was given', person: 'Nurse Sarah' },
        { id: 4, date: 'Jan 15, 9:30 AM', type: '📊', text: 'Your vitals were recorded - stable', person: 'Nurse Sarah' },
        { id: 5, date: 'Jan 15, 10:00 AM', type: '🩹', text: 'Wound was dressed carefully', person: 'Nurse Sarah' },
        { id: 6, date: 'Jan 16, 11:00 AM', type: '👨‍⚕️', text: 'Doctor reviewed your recovery', person: 'Dr. Sharma' },
        { id: 7, date: 'Jan 16, 12:00 PM', type: '💉', text: 'IV fluid was replaced', person: 'Nurse Sarah' },
        { id: 8, date: 'Jan 16, 3:00 PM', type: '📊', text: 'Vitals improving - BP normalizing', person: 'Nurse Sarah' }
    ];

    return (
        <div className="patient-layout">
            <PatientSidebar />
            <main className="main-content">

                <header className="page-header">
                    <h1>My Care Journey</h1>
                    <p>Complete record of your hospital care</p>
                </header>

                <section className="blockchain-badge">
                    <div className="blockchain-info">
                        <h2>⛓️ Your care records are secured by blockchain</h2>
                        <p className="verified-badge mt-5">✓ Tamper-proof and verified</p>
                    </div>
                </section>

                <section className="recovery-progress-card">
                    <div className="recovery-header">
                        <h3>Recovery Progress: 45%</h3>
                    </div>
                    <div className="recovery-bar-container">
                        <div className="recovery-bar" style={{ width: '45%' }}></div>
                        <span className="marker start">Admitted: Jan 15</span>
                        <span className="marker end">Est. Discharge: Jan 22</span>
                    </div>
                </section>

                <section className="timeline-section">
                    <div className="timeline-container">
                        <div className="timeline-line"></div>
                        {events.map((event, index) => (
                            <div key={event.id} className={`timeline-event ${index % 2 === 0 ? 'left' : 'right'}`}>
                                <div className="event-icon">{event.type}</div>
                                <div className="event-content">
                                    <div className="event-time">{event.date}</div>
                                    <p>{event.text}</p>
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

export default PatientTimeline;
