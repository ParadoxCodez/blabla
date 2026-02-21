import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NurseSidebar from '../../components/nurse/NurseSidebar';
import './QRScannerPage.css';

const QRScannerPage = () => {
    const navigate = useNavigate();
    const [scanning, setScanning] = useState(false);
    const [verified, setVerified] = useState(false);

    const simulateScan = () => {
        setScanning(true);
        setTimeout(() => {
            setScanning(false);
            setVerified(true);
        }, 1500);
    };

    const handleScanAnother = () => {
        setVerified(false);
    };

    const recentScans = [
        { name: 'Raj Mehta', room: '101', time: '9:00 AM' },
        { name: 'Priya Shah', room: '102', time: '9:45 AM' },
        { name: 'Amit Patel', room: '103', time: '10:30 AM' }
    ];

    return (
        <div className="nurse-layout page-wrapper">
            <NurseSidebar />
            <main className="main-content">

                <header className="page-header">
                    <h1>📱 QR Patient Verification</h1>
                    <p className="subtitle">Scan patient bed QR code to verify identity</p>
                </header>

                <div className="scanner-layout">
                    <div className="scanner-section">

                        {!verified ? (
                            <div className="scanner-container">
                                <div className="demo-badge">Demo Mode</div>
                                <div className="qr-scanner-box">
                                    <div className="corner top-left"></div>
                                    <div className="corner top-right"></div>
                                    <div className="corner bottom-left"></div>
                                    <div className="corner bottom-right"></div>

                                    <div className="scan-line animated"></div>
                                </div>
                                <p className="scanner-instruction">Point camera at patient QR code</p>
                                <button className="btn-primary mt-20" onClick={simulateScan} disabled={scanning}>
                                    {scanning ? 'Scanning...' : 'Simulate QR Scan'}
                                </button>
                            </div>
                        ) : (
                            <div className="verified-container slide-up">
                                <div className="success-check">✅</div>
                                <h2>Patient Verified!</h2>

                                <div className="verified-patient-card">
                                    <div className="vp-top">
                                        <div className="vp-avatar bg-red">RM</div>
                                        <div className="vp-info">
                                            <h3>Raj Mehta</h3>
                                            <span className="vp-id">ID: P001</span>
                                        </div>
                                    </div>

                                    <div className="vp-details">
                                        <div className="vp-row"><span>Room:</span> <strong>101</strong></div>
                                        <div className="vp-row"><span>Condition:</span> <strong>Post Surgery</strong></div>
                                        <div className="vp-row"><span>Priority:</span> <strong className="teal-text">CRITICAL</strong></div>
                                        <div className="vp-row"><span>Assigned Nurse:</span> <strong className="teal-text">Sarah Johnson ✓</strong></div>
                                    </div>

                                    <div className="vp-actions">
                                        <button className="btn-primary w-100" onClick={() => navigate('/nurse/patient-missions')}>Open Patient Missions</button>
                                        <button className="btn-outlined w-100 mt-10" onClick={handleScanAnother}>Scan Another Patient</button>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>

                    <div className="recent-scans-section">
                        <h3>Recent Scans</h3>
                        <div className="recent-scans-list">
                            {recentScans.map((scan, idx) => (
                                <div key={idx} className="recent-scan-item">
                                    <div className="rs-info">
                                        <strong>{scan.name}</strong> - Room {scan.room}
                                    </div>
                                    <div className="rs-meta">
                                        <span className="rs-time">{scan.time}</span>
                                        <span className="rs-check">✅</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
};

export default QRScannerPage;
