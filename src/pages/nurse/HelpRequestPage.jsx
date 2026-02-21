import React, { useState, useEffect } from 'react';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import './HelpRequestPage.css';
import { showToast } from '../../components/NotificationToast';

const HelpRequestPage = () => {
    const [findingMatch, setFindingMatch] = useState(false);
    const [matchFound, setMatchFound] = useState(false);

    const handleFindMatch = () => {
        setFindingMatch(true);
        setTimeout(() => {
            setFindingMatch(false);
            setMatchFound(true);
        }, 1500);
    };

    const [activeRequests, setActiveRequests] = useState([
        { id: 1, title: 'Request #1: IV Assistance', sentTo: 'Meena Kumar', status: 'Accepted ✅', color: 'text-green', eta: '3 mins' },
        { id: 2, title: 'Request #2: Patient Lift', sentTo: 'Ravi Singh', status: 'Pending ⏳', color: 'text-orange', eta: '-' }
    ]);

    const [showOthers, setShowOthers] = useState(false);

    const handleSendRequest = (nurseName) => {
        showToast('success', 'Help Requested', `🤝 Request sent to ${nurseName}!`);
        setActiveRequests([...activeRequests, {
            id: Date.now(),
            title: `Request #${activeRequests.length + 1}: General Help`,
            sentTo: nurseName,
            status: 'Pending ⏳',
            color: 'text-orange',
            eta: '-'
        }]);
    };

    const availableNurses = [
        { name: 'Meena Kumar', expert: 'IV Expert', load: 45, status: 'Available', eta: '2 min away', statusIcon: '✅' },
        { name: 'Ravi Singh', expert: 'General', load: 82, status: 'High Load', eta: '5 min away', statusIcon: '⚠️' },
        { name: 'Ankit Shah', expert: 'Pediatric', load: 38, status: 'Available', eta: '8 min away', statusIcon: '✅' },
        { name: 'Kavya Reddy', expert: 'Surgery', load: 57, status: 'Available', eta: '4 min away', statusIcon: '✅' }
    ];

    return (
        <div className="nurse-layout">
            <NurseSidebar />
            <main className="main-content">

                <header className="page-header">
                    <h1>🤝 Request Help from Team</h1>
                    <p className="subtitle">AI will find the best available nurse for your need</p>
                </header>

                <section className="current-load-card">
                    <div className="load-info">
                        <h3>Your Workload Rating</h3>
                        <span className="load-percent">68%</span>
                    </div>
                    <div className="load-bar-wrap">
                        <div className="load-fill orange" style={{ width: '68%' }}></div>
                    </div>
                    <p className="warning-text">Your load is above recommended level. It's safe to request help.</p>
                </section>

                <div className="help-grid">
                    <div className="help-left">
                        <section className="request-form-card">
                            <h2>New Help Request</h2>

                            <div className="form-group mt-20">
                                <label>Type of Help Needed</label>
                                <select className="form-input">
                                    <option>IV Insertion needed</option>
                                    <option>Patient lift assistance</option>
                                    <option>Medicine verification</option>
                                    <option>Emergency support</option>
                                    <option>Complex procedure help</option>
                                    <option>General assistance</option>
                                </select>
                            </div>

                            <div className="form-layout-row mt-15">
                                <div className="form-group flex-1">
                                    <label>Select Patient</label>
                                    <select className="form-input">
                                        <option>Raj Mehta</option>
                                        <option>Priya Shah</option>
                                        <option>Amit Patel</option>
                                    </select>
                                </div>
                                <div className="form-group flex-1">
                                    <label>Room Number</label>
                                    <input type="text" className="form-input" disabled value="Room 101" />
                                </div>
                            </div>

                            <div className="form-group mt-15">
                                <label>Urgency Level</label>
                                <div className="urgency-selector">
                                    <label className="urgency-option"><input type="radio" name="urgency" /> <span className="u-btn bg-red">🔴 Immediate (&lt; 5 mins)</span></label>
                                    <label className="urgency-option"><input type="radio" name="urgency" defaultChecked /> <span className="u-btn bg-orange">🟠 Urgent (&lt; 15 mins)</span></label>
                                    <label className="urgency-option"><input type="radio" name="urgency" /> <span className="u-btn bg-yellow">🟡 Soon (&lt; 30 mins)</span></label>
                                </div>
                            </div>

                            <div className="form-group mt-20">
                                <label>Additional Notes (Optional)</label>
                                <textarea className="form-textarea" rows="3" placeholder="Any specific details..."></textarea>
                            </div>

                            <button className="btn-primary w-100 mt-20" onClick={handleFindMatch} disabled={findingMatch}>
                                {findingMatch ? 'Analyzing...' : 'Find Best Available Nurse'}
                            </button>

                        </section>
                    </div>

                    <div className="help-right">

                        {findingMatch && (
                            <div className="ai-matching-state fade-in">
                                <div className="teal-loader"></div>
                                <h3>🤖 AI is analyzing available nurses...</h3>
                                <div className="progress-bar-wrap mt-15">
                                    <div className="progress-fill"></div>
                                </div>
                            </div>
                        )}

                        {matchFound && (
                            <div className="ai-recommendation-card fade-in">
                                <div className="match-header">
                                    <h2>✨ Best Match Found</h2>
                                </div>
                                <div className="match-body">
                                    <div className="match-profile">
                                        <div className="m-avatar">MK</div>
                                        <div className="m-info">
                                            <h3>Meena Kumar</h3>
                                            <span>Senior Nurse</span>
                                        </div>
                                    </div>

                                    <div className="match-reasons">
                                        <ul>
                                            <li>✅ IV Insertion Expert</li>
                                            <li>✅ Currently available</li>
                                            <li>✅ Low workload (45%)</li>
                                            <li>✅ Nearby - Ward B (2 min away)</li>
                                        </ul>
                                    </div>

                                    <div className="match-actions">
                                        <button className="btn-primary w-100" onClick={() => handleSendRequest('Meena Kumar')}>Send Request to Meena Kumar</button>
                                        <button className="btn-text" onClick={() => setShowOthers(true)}>See Other Options</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(showOthers || !matchFound) && (
                            <section className="available-nurses-list mt-30 fade-in">
                                <h3>All Available Nurses</h3>
                                <div className="nurses-stack">
                                    {availableNurses.map((n, i) => (
                                        <div key={i} className="mini-nurse-card">
                                            <div className="n-details">
                                                <strong>{n.name}</strong>
                                                <span>{n.expert} | {n.eta}</span>
                                            </div>
                                            <div className="n-status">
                                                <span className="small-text">{n.statusIcon} {n.status}</span>
                                                <div className="mini-load-bar"><div className={`load-fill ${n.load > 60 ? 'orange' : 'teal'}`} style={{ width: `${n.load}%` }}></div></div>
                                            </div>
                                            <button className="btn-outline-small" onClick={() => handleSendRequest(n.name)}>Request</button>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section className="active-requests-section mt-30">
                            <h3>My Active Requests</h3>
                            <div className="req-cards">
                                {activeRequests.map(req => (
                                    <div key={req.id} className="req-status-card fade-in">
                                        <div className="req-top">
                                            <strong>{req.title}</strong>
                                            <span className="eta">ETA: {req.eta}</span>
                                        </div>
                                        <div className="req-mid">Sent to: {req.sentTo}</div>
                                        <div className="req-bot text-green"><span className={req.color}>Status: {req.status}</span></div>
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

export default HelpRequestPage;
