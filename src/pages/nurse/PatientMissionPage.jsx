import React, { useState } from 'react';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import { useNavigate } from 'react-router-dom';
import './PatientMissionPage.css';
import { showToast } from '../../components/NotificationToast';

const PatientMissionPage = () => {
    const navigate = useNavigate();
    const [voiceGuidance, setVoiceGuidance] = useState(false);
    const [missions, setMissions] = useState([
        {
            id: 1,
            title: 'Check Blood Pressure',
            status: 'IN PROGRESS',
            priority: 'HIGH',
            due: '9:30 AM',
            color: 'orange',
            steps: [
                { text: 'Prepare BP machine', completed: true },
                { text: 'Place cuff correctly', completed: true },
                { text: 'Record reading', completed: false }
            ]
        },
        {
            id: 2,
            title: 'Administer Antibiotic',
            status: 'PENDING',
            priority: 'CRITICAL',
            due: '10:00 AM',
            color: 'red',
            steps: [
                { text: 'Verify medicine', completed: false },
                { text: 'Check patient ID', completed: false },
                { text: 'Administer dose', completed: false }
            ]
        },
        {
            id: 3,
            title: 'Change IV Fluid',
            status: 'PENDING',
            priority: 'MODERATE',
            due: '11:00 AM',
            color: 'orange',
            steps: [
                { text: 'Prepare new IV bag', completed: false },
                { text: 'Check flow rate', completed: false },
                { text: 'Replace and secure', completed: false }
            ]
        },
        {
            id: 4,
            title: 'Post-Surgery Monitoring',
            status: 'COMPLETED',
            priority: 'HIGH',
            due: '8:45 AM',
            color: 'green',
            steps: [
                { text: 'Check vitals', completed: true },
                { text: 'Assess pain level', completed: true },
                { text: 'Document findings', completed: true }
            ]
        }
    ]);

    const toggleStep = (missionId, stepIdx) => {
        setMissions(missions.map(m => {
            if (m.id === missionId && m.status !== 'COMPLETED') {
                const newSteps = [...m.steps];
                newSteps[stepIdx].completed = !newSteps[stepIdx].completed;
                const allChecked = newSteps.every(s => s.completed);
                if (allChecked) {
                    showToast('success', 'Mission Updated', '✅ Mission Completed!');
                }
                return {
                    ...m,
                    steps: newSteps,
                    status: allChecked ? 'COMPLETED' : (m.status === 'PENDING' ? 'IN PROGRESS' : m.status)
                };
            }
            return m;
        }));
    };

    const handleMissionAction = (missionId, currentStatus) => {
        setMissions(missions.map(m => {
            if (m.id === missionId) {
                if (currentStatus === 'PENDING') {
                    return { ...m, status: 'IN PROGRESS' };
                } else if (currentStatus === 'IN PROGRESS') {
                    showToast('success', 'Mission Updated', '✅ Mission Completed!');
                    const allStepsCompleted = m.steps.map(s => ({ ...s, completed: true }));
                    return { ...m, status: 'COMPLETED', steps: allStepsCompleted };
                }
            }
            return m;
        }));
    };

    const getProgress = (steps) => {
        const completed = steps.filter(s => s.completed).length;
        return (completed / steps.length) * 100;
    };

    return (
        <div className="nurse-layout">
            <NurseSidebar />
            <main className="main-content">
                <div className="patient-header-card">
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
                        <button className="btn-outline-teal" onClick={() => navigate('/nurse/care-timeline')}>View Timeline</button>
                        <button className="btn-outline-gray" onClick={() => navigate('/nurse-dashboard')}>Back to Dashboard</button>
                    </div>
                </div>

                <section className="missions-section">
                    <div className="section-title">
                        <h2>Active Missions <span className="badge-count">4</span></h2>
                    </div>

                    <div className="missions-grid">
                        {missions.map(mission => (
                            <div key={mission.id} className={`mission-card priority-${mission.color} ${mission.status === 'COMPLETED' ? 'completed-card' : ''}`}>
                                <div className="mission-header">
                                    <span className="mission-id">Mission 0{mission.id}</span>
                                    <span className={`status-badge ${mission.status.replace(' ', '-').toLowerCase()}`}>
                                        {mission.status}
                                    </span>
                                </div>
                                <h3>{mission.title}</h3>
                                <div className="mission-meta">
                                    <span className="due-time">Due: {mission.due}</span>
                                </div>

                                <div className="progress-container">
                                    <div className="progress-bar" style={{ width: `${getProgress(mission.steps)}%` }}></div>
                                </div>

                                <div className="steps-list">
                                    {mission.steps.map((step, idx) => (
                                        <div
                                            key={idx}
                                            className="step-item"
                                            onClick={() => toggleStep(mission.id, idx)}
                                        >
                                            <span className="check-box">{step.completed ? '✅' : '⬜'}</span>
                                            <span className={step.completed ? 'step-text done' : 'step-text'}>{step.text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mission-action">
                                    {mission.status === 'COMPLETED' ? (
                                        <div className="completed-overlay fade-in">✅ Completed</div>
                                    ) : (
                                        <button className="btn-primary w-100" onClick={() => handleMissionAction(mission.id, mission.status)}>
                                            {mission.status === 'PENDING' ? 'Start Mission' : 'Mark Complete'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="voice-guidance-card">
                    <div className="voice-header">
                        <h3>🎙️ Voice Guidance Mode</h3>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={voiceGuidance} onChange={() => setVoiceGuidance(!voiceGuidance)} />
                            <span className="slider"></span>
                        </label>
                    </div>
                    {voiceGuidance && (
                        <div className="voice-active">
                            <div className="mic-icon pulsing">🎤</div>
                            <p>Guidance Active - Step by step instructions will be read aloud</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default PatientMissionPage;
