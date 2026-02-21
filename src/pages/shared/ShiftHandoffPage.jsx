import React, { useState, useEffect } from 'react';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import { useNavigate } from 'react-router-dom';
import './ShiftHandoffPage.css';
import { showToast } from '../../components/NotificationToast';

const ShiftHandoffPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [complete, setComplete] = useState(false);
    const [editing, setEditing] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleConfirm = () => {
        setShowModal(true);
    };

    const finalizeConfirm = () => {
        setComplete(true);
        setShowModal(false);
        showToast('success', 'Handoff Confirmed', '✅ Handoff Complete! Redirecting...');
        setTimeout(() => navigate('/nurse-dashboard'), 2500);
    };

    const handleEdit = () => {
        if (editing) {
            showToast('success', 'Summary Saved', 'Changes saved successfully.');
        }
        setEditing(!editing);
    };

    const handleDownload = () => {
        showToast('info', 'Downloading', 'Preparing PDF format...');
        setTimeout(() => showToast('success', 'Download Complete', '✅ PDF Downloaded.'), 1500);
    };

    const patients = [
        { name: 'Raj Mehta', condition: 'Post Surgery', status: 'Stable', tasks: '2 tasks', priority: 'HIGH', pColor: 'red' },
        { name: 'Priya Shah', condition: 'Cardiac', status: 'Critical', tasks: '3 tasks', priority: 'CRITICAL', pColor: 'red' },
        { name: 'Amit Patel', condition: 'Pneumonia', status: 'Improving', tasks: '1 task', priority: 'MODERATE', pColor: 'orange' },
        { name: 'Sunita Roy', condition: 'Diabetes', status: 'Stable', tasks: '0 tasks', priority: 'LOW', pColor: 'green' },
        { name: 'Karan Singh', condition: 'Fracture', status: 'Stable', tasks: '1 task', priority: 'LOW', pColor: 'green' },
        { name: 'Meera Joshi', condition: 'Recovery', status: 'Stable', tasks: '0 tasks', priority: 'LOW', pColor: 'green' }
    ];

    const pendingMissions = [
        { patient: 'Raj Mehta', task: 'IV Fluid Change', time: 'Due 4:00 PM', priority: 'HIGH', color: 'red' },
        { patient: 'Priya Shah', task: 'Medicine Dose', time: 'Due 3:30 PM', priority: 'CRITICAL', color: 'red' },
        { patient: 'Amit Patel', task: 'Vitals Check', time: 'Due 5:00 PM', priority: 'MODERATE', color: 'orange' },
        { patient: 'Karan Singh', task: 'Wound Dressing', time: 'Due 6:00 PM', priority: 'LOW', color: 'green' }
    ];

    const medicines = [
        { patient: 'Raj Mehta', med: 'Amoxicillin 500mg', dose: '1 dose', time: '10:00 AM', next: '6:00 PM' },
        { patient: 'Priya Shah', med: 'Aspirin 81mg', dose: '1 dose', time: '9:00 AM', next: '9:00 PM' },
        { patient: 'Amit Patel', med: 'Cough Syrup', dose: '10ml', time: '12:00 PM', next: '8:00 PM' },
        { patient: 'Sunita Roy', med: 'Insulin', dose: '10 units', time: '8:00 AM', next: '8:00 PM' },
        { patient: 'Karan Singh', med: 'Paracetamol 650mg', dose: '1 tablet', time: '1:00 PM', next: 'As needed' }
    ];

    return (
        <div className="nurse-layout">
            <NurseSidebar />
            <main className="main-content">

                <header className="page-header">
                    <h1>🔄 Shift Handoff Summary</h1>
                    <p className="subtitle">AI Generated - End of Shift Report</p>
                    <div className="shift-info">
                        <span><strong>Sarah Johnson</strong> | Morning (7AM - 3PM)</span>
                        <span>Generated at: {currentTime}</span>
                    </div>
                </header>

                {loading ? (
                    <div className="loading-container">
                        <div className="teal-loader"></div>
                        <h3>🤖 AI is analyzing your shift data...</h3>
                        <div className="progress-bar-wrap">
                            <div className="progress-fill"></div>
                        </div>
                    </div>
                ) : (
                    <div className="handoff-content fade-in">

                        <div className="handoff-card">
                            <div className="card-banner">
                                <h2>AI Handoff Report Ready</h2>
                                <span className="verified-badge">✓ Blockchain Timestamp Added</span>
                            </div>

                            <div className="card-body">

                                <section className="section-overview">
                                    <div className="overview-row">
                                        <div className="overview-item"><span>Patients Handled</span><strong>6</strong></div>
                                        <div className="overview-item"><span>Missions Completed</span><strong>18</strong></div>
                                        <div className="overview-item"><span>Missions Pending</span><strong>4</strong></div>
                                        <div className="overview-item"><span>Alerts Raised</span><strong>2</strong></div>
                                        <div className="overview-item"><span>Duration</span><strong>8 hours</strong></div>
                                    </div>
                                </section>

                                <div className="grid-sections">
                                    <div className="grid-left">
                                        <section className="section-block">
                                            <h3>Patient Status Summary</h3>
                                            <table className="handoff-table">
                                                <thead>
                                                    <tr>
                                                        <th>Patient</th>
                                                        <th>Condition</th>
                                                        <th>Status</th>
                                                        <th>Pending Tasks</th>
                                                        <th>Priority</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {patients.map((p, i) => (
                                                        <tr key={i}>
                                                            <td><strong>{p.name}</strong></td>
                                                            <td>{p.condition}</td>
                                                            <td>{p.status}</td>
                                                            <td>{p.tasks}</td>
                                                            <td><span className={`badge-priority ${p.pColor}`}>{p.priority}</span></td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </section>

                                        <section className="section-block">
                                            <h3>Medicines Given This Shift</h3>
                                            <table className="handoff-table compact">
                                                <thead>
                                                    <tr>
                                                        <th>Patient</th>
                                                        <th>Medicine</th>
                                                        <th>Dose</th>
                                                        <th>Time Given</th>
                                                        <th>Next Due</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {medicines.map((m, i) => (
                                                        <tr key={i}>
                                                            <td>{m.patient}</td>
                                                            <td>{m.med}</td>
                                                            <td>{m.dose}</td>
                                                            <td>{m.time}</td>
                                                            <td>{m.next}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </section>
                                    </div>

                                    <div className="grid-right">
                                        <section className="section-block">
                                            <h3>Pending Missions</h3>
                                            <div className="pending-list">
                                                {pendingMissions.map((pm, i) => (
                                                    <div key={i} className="pending-item">
                                                        <span className="icon">⏳</span>
                                                        <div className="details">
                                                            <strong>{pm.patient}</strong> - {pm.task}
                                                            <div className="meta">
                                                                <span className="time">{pm.time}</span>
                                                                <span className={`badge-priority ${pm.color}`}>{pm.priority}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>

                                        <section className="section-block">
                                            <h3>Critical Notes</h3>
                                            <div className="notes-card">
                                                {editing ? (
                                                    <textarea
                                                        className="form-textarea w-100"
                                                        rows="5"
                                                        defaultValue="⚠️ Raj Mehta: BP fluctuating, monitor every 30 mins&#13;&#10;⚠️ Priya Shah: Oxygen levels borderline, keep watch&#13;&#10;ℹ️ Amit Patel: Responding well to antibiotics"
                                                    />
                                                ) : (
                                                    <>
                                                        <p>⚠️ <strong>Raj Mehta:</strong> BP fluctuating, monitor every 30 mins</p>
                                                        <p>⚠️ <strong>Priya Shah:</strong> Oxygen levels borderline, keep watch</p>
                                                        <p>ℹ️ <strong>Amit Patel:</strong> Responding well to antibiotics</p>
                                                    </>
                                                )}
                                            </div>
                                        </section>

                                        <section className="section-block handoff-to">
                                            <h3>Incoming Nurse Assignment</h3>
                                            <div className="incoming-nurse-card">
                                                <div className="inc-avatar">MK</div>
                                                <div className="inc-info">
                                                    <strong>Meena Kumar</strong>
                                                    <span>Shift: Evening (3PM - 11PM)</span>
                                                </div>
                                            </div>
                                        </section>
                                    </div>
                                </div>

                            </div>

                            <div className="handoff-actions">
                                <button className="btn-outline" onClick={handleEdit}>
                                    {editing ? '💾 Save Summary' : '✏️ Edit Summary'}
                                </button>
                                <button className="btn-outline" onClick={handleDownload}>📥 Download PDF Report</button>

                                {complete ? (
                                    <div className="success-msg fade-in">
                                        ✅ Handoff Complete - Blockchain Record Created ⛓️
                                    </div>
                                ) : (
                                    <button className="btn-confirm-handoff" onClick={handleConfirm}>
                                        ✅ Confirm Handoff
                                    </button>
                                )}
                            </div>

                        </div>

                    </div>
                )}

                {showModal && (
                    <div className="cancel-modal-overlay">
                        <div className="cancel-modal slide-up" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', margin: '0 0 1rem' }}>⛓️</div>
                            <h2>Confirm to Blockchain</h2>
                            <p>You are about to write this handoff summary to the immutable hospital blockchain. Do you wish to proceed?</p>
                            <div className="modal-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
                                <button className="btn-outline-gray" onClick={() => setShowModal(false)}>Cancel</button>
                                <button className="btn-primary" onClick={finalizeConfirm}>Sign & Confirm</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default ShiftHandoffPage;
