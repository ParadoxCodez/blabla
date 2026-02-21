import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmergencyPage.css';
import { showToast } from '../../components/NotificationToast';

const EmergencyPage = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [etaText, setEtaText] = useState("Awaiting Response...");
    const [showResolved, setShowResolved] = useState(false);
    const [timeLeft, setTimeLeft] = useState(180); // 3:00
    const [showCancelModal, setShowCancelModal] = useState(false);

    const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const sequence = [
        { delay: 2000, msg: 'Doctor on Duty - Dr. Sharma - Notified' },
        { delay: 3000, msg: 'Ward Supervisor - Ms. Kapoor - Notified' },
        { delay: 4000, msg: 'Nearest Nurse - Meena Kumar - Notified' },
        { delay: 5000, msg: 'Emergency Team - 4 members - Notified' }
    ];

    useEffect(() => {
        showToast('error', 'Emergency Activated', '🚨 Emergency Alert Sent!');
        const timeouts = [];
        sequence.forEach(item => {
            const t = setTimeout(() => {
                setNotifications(prev => [...prev, item.msg]);
            }, item.delay);
            timeouts.push(t);
        });

        const responseTimer = setTimeout(() => {
            setEtaText("Responders en route");
        }, 6000);

        const resolvedTimer = setTimeout(() => {
            setShowResolved(true);
        }, 10000);

        return () => {
            timeouts.forEach(clearTimeout);
            clearTimeout(responseTimer);
            clearTimeout(resolvedTimer);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleCancel = () => {
        setShowCancelModal(true);
    };

    const confirmCancel = () => {
        showToast('info', 'Alert Canceled', 'Emergency alert has been canceled.');
        navigate(-1);
    };

    const handleEscalate = () => {
        showToast('warning', 'Escalating', 'Escalating alert to Hospital Admin!');
    };

    const handleResolved = () => {
        showToast('success', 'Resolved', 'Emergency marked as resolved.');
        setTimeout(() => navigate(-1), 1000);
    };

    return (
        <div className="emergency-page">
            <div className="emergency-overlay pulse-border">

                <header className="emergency-header">
                    <h1>🚨 EMERGENCY ALERT ACTIVATED 🚨</h1>
                    <p className="subtitle">All nearby staff are being notified immediately</p>
                    <div className="timestamp">Alert raised at: {currentTime}</div>
                </header>

                <main className="emergency-main">

                    <div className="alert-status-card">
                        <div className="patient-context">
                            <span>Room: 101</span>
                            <span>Patient: Raj Mehta</span>
                            <span>Ward: ICU</span>
                        </div>

                        <div className="alert-type-selector">
                            <label>
                                <input type="radio" name="urgency" defaultChecked />
                                <span className="radio-btn red">🔴 Critical Emergency</span>
                            </label>
                            <label>
                                <input type="radio" name="urgency" />
                                <span className="radio-btn orange">🟠 Urgent Assistance</span>
                            </label>
                            <label>
                                <input type="radio" name="urgency" />
                                <span className="radio-btn yellow">🟡 Medical Support</span>
                            </label>
                        </div>

                        <div className="alert-details">
                            <label>Description</label>
                            <textarea className="form-textarea" placeholder="Describe the emergency..." rows="3"></textarea>
                            <div className="location-field mt-10">
                                <strong>Location:</strong> ICU Ward - Room 101
                            </div>
                        </div>
                    </div>

                    <div className="info-panels">

                        <div className="notification-status-panel">
                            <h3>Notification Status</h3>
                            <div className="notif-list">
                                {notifications.length === 0 && <div className="loading-text">Notifying...</div>}
                                {notifications.map((msg, idx) => (
                                    <div key={idx} className="notif-item fade-in">
                                        <span className="check">✅</span> {msg}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="response-tracker-panel">
                            <h3>Response Tracker</h3>

                            {etaText === "Awaiting Response..." ? (
                                <div className="awaiting-text pulse">{etaText}</div>
                            ) : (
                                <div className="responders-list">
                                    <div className="responder-badge green">
                                        <strong>Dr. Sharma</strong> - Responding - ETA 3 mins
                                    </div>
                                    <div className="responder-badge green">
                                        <strong>Meena Kumar</strong> - On the way
                                    </div>
                                </div>
                            )}

                            <div className="countdown-box mt-20">
                                <span className="eta-label">Response ETA</span>
                                <div className="huge-timer">{formatTime(timeLeft)}</div>
                            </div>
                        </div>

                    </div>

                    <div className="action-buttons mt-20">
                        <button className="btn-cancel" onClick={handleCancel}>Cancel Alert</button>
                        <button className="btn-escalate" onClick={handleEscalate}>Escalate to Hospital Admin</button>
                        {showResolved && (
                            <button className="btn-resolved fade-in" onClick={handleResolved}>Mark as Resolved</button>
                        )}
                    </div>

                </main>

                <footer className="emergency-footer mt-20">
                    <p className="pulse-soft">Stay calm. Help is on the way.</p>
                </footer>

                {showCancelModal && (
                    <div className="cancel-modal-overlay">
                        <div className="cancel-modal slide-up">
                            <h2>Cancel Emergency Alert?</h2>
                            <p>Are you sure you want to cancel this emergency alert? This action cannot be undone.</p>
                            <div className="modal-actions">
                                <button className="btn-outline-gray" onClick={() => setShowCancelModal(false)}>No, Keep Alert</button>
                                <button className="btn-cancel" onClick={confirmCancel}>Yes, Cancel Alert</button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default EmergencyPage;
