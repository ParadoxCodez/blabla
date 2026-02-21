import React, { useState } from 'react';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import { useNavigate } from 'react-router-dom';
import './UpdateTreatmentPage.css';

const UpdateTreatmentPage = () => {
    const navigate = useNavigate();
    const [showToast, setShowToast] = useState(false);
    const [showModal, setShowModal] = useState(false);

    // Form State Demo
    const [meds, setMeds] = useState([
        { id: 1, name: 'Amoxicillin 500mg', dosage: '500mg', freq: 'Every 8h', route: 'Oral' },
        { id: 2, name: 'Paracetamol 650mg', dosage: '650mg', freq: 'As needed', route: 'Oral' }
    ]);
    const [newMed, setNewMed] = useState({ name: '', dosage: '', freq: 'Every 8h', route: 'Oral' });

    const [missions, setMissions] = useState([]);
    const [newMission, setNewMission] = useState({ nurse: 'Sarah Johnson', title: '', time: '', priority: 'MODERATE' });

    const addMed = () => {
        if (newMed.name) {
            setMeds([...meds, { ...newMed, id: Date.now() }]);
            setNewMed({ name: '', dosage: '', freq: 'Every 8h', route: 'Oral' });
        }
    };

    const removeMed = (id) => {
        setMeds(meds.filter(m => m.id !== id));
    };

    const addMission = () => {
        if (newMission.title) {
            setMissions([...missions, { ...newMission, id: Date.now() }]);
            setNewMission({ nurse: 'Sarah Johnson', title: '', time: '', priority: 'MODERATE' });
        }
    };

    const handleSave = () => {
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
            setShowModal(true);
        }, 1500);
    };

    return (
        <div className="doctor-layout">
            <DoctorSidebar />
            <main className="main-content">

                {showToast && (
                    <div className="toast-notification">
                        ✅ Treatment Plan Updated Successfully - Blockchain Record Created
                    </div>
                )}

                <div className="page-header">
                    <h1>Update Treatment Plan</h1>
                    <p>Editing Active Plan for: <strong>Raj Mehta</strong></p>
                </div>

                <div className="patient-mini-card">
                    <div className="mini-avatar">RM</div>
                    <div className="mini-details">
                        <h2>Raj Mehta</h2>
                        <span>Room 101 | Post Surgery Complications</span>
                    </div>
                    <div className="priority-badge priority-critical">CRITICAL</div>
                </div>

                <div className="form-container">

                    {/* SECTION 1 */}
                    <section className="form-section">
                        <h3>1. Diagnosis & Condition</h3>

                        <div className="form-group">
                            <label>Primary Diagnosis</label>
                            <input type="text" defaultValue="Post Surgery Complications" className="form-input" />
                        </div>

                        <div className="form-row">
                            <div className="form-group half">
                                <label>Secondary Conditions (Comma separated)</label>
                                <input type="text" defaultValue="Hypertension, Mild Fever" className="form-input" />
                            </div>
                            <div className="form-group half">
                                <label>Severity Level</label>
                                <select className="form-input" defaultValue="Critical">
                                    <option>Mild</option>
                                    <option>Moderate</option>
                                    <option>Severe</option>
                                    <option>Critical</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Clinical Notes</label>
                            <textarea
                                className="form-textarea"
                                rows="4"
                                defaultValue="Patient recovering from appendectomy. BP is fluctuating, need to monitor closely. Continue current antibiotic course. Introduce liquid diet if tolerated."
                            ></textarea>
                        </div>
                    </section>

                    {/* SECTION 2 */}
                    <section className="form-section">
                        <h3>2. Medications</h3>

                        <div className="current-meds">
                            {meds.map(med => (
                                <div key={med.id} className="med-chip">
                                    <span>{med.name} - {med.dosage} ({med.route}, {med.freq})</span>
                                    <button className="del-btn" onClick={() => removeMed(med.id)}>❌</button>
                                </div>
                            ))}
                        </div>

                        <div className="add-med-box">
                            <h4>Add New Medication</h4>
                            <div className="form-row multi">
                                <input
                                    type="text"
                                    placeholder="Medicine Name"
                                    className="form-input"
                                    value={newMed.name}
                                    onChange={e => setNewMed({ ...newMed, name: e.target.value })}
                                />
                                <input
                                    type="text"
                                    placeholder="Dosage"
                                    className="form-input small"
                                    value={newMed.dosage}
                                    onChange={e => setNewMed({ ...newMed, dosage: e.target.value })}
                                />
                                <select
                                    className="form-input"
                                    value={newMed.freq}
                                    onChange={e => setNewMed({ ...newMed, freq: e.target.value })}
                                >
                                    <option>Every 4h</option><option>Every 6h</option>
                                    <option>Every 8h</option><option>Every 12h</option>
                                    <option>Every 24h</option><option>As needed</option>
                                </select>
                                <select
                                    className="form-input small"
                                    value={newMed.route}
                                    onChange={e => setNewMed({ ...newMed, route: e.target.value })}
                                >
                                    <option>Oral</option><option>IV</option><option>Injection</option>
                                </select>
                                <button className="btn-secondary" onClick={addMed}>Add</button>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 3 */}
                    <section className="form-section">
                        <h3>3. Care Instructions for Nursing Team</h3>
                        <textarea
                            className="form-textarea"
                            rows="4"
                            defaultValue="- Check BP every 2 hours&#13;- Monitor incision site for infection&#13;- Ensure strict bed rest"
                        ></textarea>
                    </section>

                    {/* SECTION 4 */}
                    <section className="form-section alerts-section">
                        <h3>4. Monitoring & Alert Thresholds</h3>
                        <div className="form-row threes">
                            <div className="form-group input-with-addon">
                                <label>Alert BP Above</label>
                                <div className="addon-wrap">
                                    <input type="number" defaultValue="150" className="form-input" />
                                    <span className="addon">mmHg</span>
                                </div>
                            </div>
                            <div className="form-group input-with-addon">
                                <label>Alert Temp Above</label>
                                <div className="addon-wrap">
                                    <input type="number" defaultValue="100.5" className="form-input" />
                                    <span className="addon">°F</span>
                                </div>
                            </div>
                            <div className="form-group input-with-addon">
                                <label>Alert SpO2 Below</label>
                                <div className="addon-wrap">
                                    <input type="number" defaultValue="94" className="form-input" />
                                    <span className="addon">%</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 5 */}
                    <section className="form-section">
                        <h3>5. Assign Direct Missions to Nurses</h3>
                        <div className="add-mission-box">
                            <div className="form-row multi">
                                <select
                                    className="form-input"
                                    value={newMission.nurse}
                                    onChange={e => setNewMission({ ...newMission, nurse: e.target.value })}
                                >
                                    <option>Sarah Johnson</option>
                                    <option>Ravi Singh</option>
                                    <option>Meena Kumar</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Task Description"
                                    className="form-input double"
                                    value={newMission.title}
                                    onChange={e => setNewMission({ ...newMission, title: e.target.value })}
                                />
                                <input
                                    type="time"
                                    className="form-input small"
                                    value={newMission.time}
                                    onChange={e => setNewMission({ ...newMission, time: e.target.value })}
                                />
                                <select
                                    className="form-input small"
                                    value={newMission.priority}
                                    onChange={e => setNewMission({ ...newMission, priority: e.target.value })}
                                >
                                    <option>HIGH</option><option>MODERATE</option><option>LOW</option>
                                </select>
                                <button className="btn-secondary" onClick={addMission}>Assign</button>
                            </div>
                        </div>

                        {missions.length > 0 && (
                            <div className="assigned-missions-list">
                                <h4>Pending Assignments</h4>
                                {missions.map(m => (
                                    <div key={m.id} className="mission-item">
                                        <span><strong>{m.nurse}:</strong> {m.title}</span>
                                        <span className="meta">Due: {m.time || 'ASAP'} | Priority: {m.priority}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <div className="form-actions">
                        <button className="btn-outline-gray" onClick={() => navigate('/doctor/patient-details')}>Cancel</button>
                        <button className="btn-primary" onClick={handleSave}>Save Treatment Plan</button>
                    </div>
                </div>

                {/* Blockchain Modal overlay */}
                {showModal && (
                    <div className="modal-overlay">
                        <div className="blockchain-modal">
                            <div className="modal-icon">⛓️</div>
                            <h2>Record Saved to Blockchain</h2>
                            <p>The updated treatment plan has been securely encrypted and added to the immutable ledger.</p>

                            <div className="block-details">
                                <div className="detail-row">
                                    <span>Block Hash:</span>
                                    <span className="hash-code">#f2a93bcd4e8f1a2b3c4d5e</span>
                                </div>
                                <div className="detail-row">
                                    <span>Timestamp:</span>
                                    <span>{new Date().toLocaleString()}</span>
                                </div>
                                <div className="detail-row">
                                    <span>Authorized By:</span>
                                    <span>Dr. Sharma (ID: D-928)</span>
                                </div>
                            </div>

                            <div className="modal-actions">
                                <button className="btn-outline-teal w-100" onClick={() => navigate('/nurse/care-timeline')}>View on Timeline</button>
                                <button className="btn-primary w-100" onClick={() => navigate('/doctor/patient-details')}>Return to Patient Details</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default UpdateTreatmentPage;
