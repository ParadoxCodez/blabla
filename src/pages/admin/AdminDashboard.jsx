import React, { useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import './AdminDashboard.css';
import { showToast } from '../../components/NotificationToast';

const AdminDashboard = () => {
    const [showReassignModal, setShowReassignModal] = useState(false);
    const [selectedNurse, setSelectedNurse] = useState('');

    const stats = [
        { label: 'Total Patients', value: '47', color: 'blue' },
        { label: 'Active Nurses', value: '12', color: 'blue' },
        { label: 'Active Doctors', value: '8', color: 'blue' },
        { label: 'Critical Cases', value: '5', color: 'red', pulsing: true },
        { label: 'Beds Available', value: '23', color: 'green' },
        { label: 'Avg Response Time', value: '4.2 min', color: 'orange' }
    ];

    const wards = [
        { name: 'ICU Ward', load: 95, status: 'OVERLOADED', color: 'red' },
        { name: 'Cardiac Ward', load: 78, status: 'HIGH', color: 'orange' },
        { name: 'General Ward A', load: 55, status: 'MODERATE', color: 'yellow' },
        { name: 'General Ward B', load: 40, status: 'NORMAL', color: 'green' },
        { name: 'Pediatric Ward', load: 62, status: 'MODERATE', color: 'yellow' },
        { name: 'Emergency', load: 88, status: 'OVERLOADED', color: 'red' },
        { name: 'Surgery Ward', load: 71, status: 'HIGH', color: 'orange' },
        { name: 'Recovery Ward', load: 35, status: 'NORMAL', color: 'green' },
        { name: 'Maternity Ward', load: 42, status: 'NORMAL', color: 'green' }
    ];

    const nurseWorkload = [
        { name: 'Sarah Johnson', dept: 'ICU', patients: 6, tasks: 12, load: 68, status: 'Moderate', color: 'yellow', icon: '⚠️' },
        { name: 'Meena Kumar', dept: 'Cardiac', patients: 5, tasks: 8, load: 45, status: 'Normal', color: 'green', icon: '✅' },
        { name: 'Ravi Singh', dept: 'General', patients: 7, tasks: 15, load: 82, status: 'Overloaded', color: 'red', icon: '🔴' },
        { name: 'Priya Nair', dept: 'Emergency', patients: 8, tasks: 18, load: 91, status: 'Critical', color: 'red', icon: '🔴' },
        { name: 'Ankit Shah', dept: 'Pediatric', patients: 4, tasks: 6, load: 38, status: 'Normal', color: 'green', icon: '✅' },
        { name: 'Kavya Reddy', dept: 'Surgery', patients: 6, tasks: 10, load: 57, status: 'Normal', color: 'green', icon: '✅' }
    ];

    const alerts = [
        { text: 'ICU Ward overloaded - 3 nurses at critical capacity', color: 'red', icon: '🔴' },
        { text: 'Emergency ward needs 2 more nurses immediately', color: 'orange', icon: '🟠' },
        { text: 'Shift change in 30 mins - handoff needed for 5 patients', color: 'yellow', icon: '🟡' }
    ];

    const activities = [
        { text: 'Sarah completed mission for Raj Mehta', time: '2 min ago', icon: '👩‍⚕️' },
        { text: 'Emergency alert raised in Room 201', time: '5 min ago', icon: '🚨' },
        { text: 'Dr. Sharma updated treatment for Priya Shah', time: '8 min ago', icon: '👨‍⚕️' },
        { text: 'Medicine administered in Room 103', time: '10 min ago', icon: '💊' },
        { text: 'Shift handoff completed - Ward B', time: '15 min ago', icon: '🔄' }
    ];

    const handleReassignClick = (nurseName) => {
        setSelectedNurse(nurseName);
        setShowReassignModal(true);
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="main-content">

                <header className="admin-top-bar">
                    <div className="header-titles">
                        <h1>Hospital Command Center 🏥</h1>
                        <p>Real-time overview of all operations</p>
                    </div>
                    <div className="top-actions">
                        <button className="btn-outline-gray">Export Report</button>
                        <div className="notification-bell">
                            🔔<span className="badge">12</span>
                        </div>
                    </div>
                </header>

                <section className="stats-row">
                    {stats.map((stat, idx) => (
                        <div key={idx} className={`stat-card border-${stat.color}`}>
                            <h2 className={stat.pulsing ? 'pulsing-text' : ''}>{stat.value}</h2>
                            <p>{stat.label}</p>
                        </div>
                    ))}
                </section>

                <section className="heatmap-section">
                    <div className="section-header">
                        <h2>Hospital Floor Heatmap</h2>
                        <p className="subtitle">Workload intensity by ward</p>
                    </div>

                    <div className="heatmap-grid">
                        {wards.map((ward, idx) => (
                            <div key={idx} className={`heatmap-box bg-${ward.color}`} title={`${ward.name} - ${ward.status} (${ward.load}% Load)`}>
                                <div className="ward-box-header">
                                    <h3>{ward.name}</h3>
                                    <span className={`status-badge ${ward.color}`}>{ward.status}</span>
                                </div>
                                <div className="ward-load-container">
                                    <div className="load-bar-bg">
                                        <div className="load-bar-fill" style={{ width: `${ward.load}%` }}></div>
                                    </div>
                                    <span className="load-percentage">{ward.load}% Load</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="admin-grid-bottom">
                    <div className="grid-left">
                        <section className="workload-table-section">
                            <h2>Nurse Workload Monitor</h2>
                            <div className="table-responsive">
                                <table className="workload-table">
                                    <thead>
                                        <tr>
                                            <th>Nurse Name</th>
                                            <th>Department</th>
                                            <th>Patients</th>
                                            <th>Tasks</th>
                                            <th>Load %</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {nurseWorkload.map((nurse, idx) => (
                                            <tr key={idx}>
                                                <td><strong>{nurse.name}</strong></td>
                                                <td>{nurse.dept}</td>
                                                <td>{nurse.patients}</td>
                                                <td>{nurse.tasks}</td>
                                                <td className="load-cell">
                                                    <div className="table-load-bar">
                                                        <div className={`fill bg-${nurse.color}`} style={{ width: `${nurse.load}%` }}></div>
                                                    </div>
                                                    <span>{nurse.load}%</span>
                                                </td>
                                                <td className={`status-text ${nurse.color}`}>{nurse.icon} {nurse.status}</td>
                                                <td>
                                                    {nurse.status === 'Normal' ? (
                                                        <button className="btn-table-view">View</button>
                                                    ) : (
                                                        <button className="btn-table-reassign" onClick={() => handleReassignClick(nurse.name)}>Reassign</button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>

                    <div className="grid-right">
                        <section className="admin-widget">
                            <h3>Bottleneck Alerts</h3>
                            <div className="alerts-list">
                                {alerts.map((alert, idx) => (
                                    <div key={idx} className={`admin-alert-card border-${alert.color}`}>
                                        <div className="alert-content">
                                            <span className="icon">{alert.icon}</span>
                                            <p>{alert.text}</p>
                                        </div>
                                        <button className="btn-action-small">Take Action</button>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="admin-widget">
                            <h3>Live Activity</h3>
                            <div className="activity-feed">
                                {activities.map((act, idx) => (
                                    <div key={idx} className="activity-item" onClick={() => showToast('info', 'Activity Detail', `Viewing: ${act.text}`)}>
                                        <span className="act-icon">{act.icon}</span>
                                        <div className="act-text">
                                            <p>{act.text}</p>
                                            <span className="time">{act.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                {/* Modal Overlay for Reassign */}
                {showReassignModal && (
                    <div className="modal-overlay">
                        <div className="reassign-modal">
                            <h2>Reassign Patients</h2>
                            <p>Select a nurse to take over tasks from <strong>{selectedNurse}</strong>.</p>

                            <div className="form-group mt-20">
                                <label>Select Available Nurse:</label>
                                <select className="form-input">
                                    <option>Meena Kumar (45% Load)</option>
                                    <option>Ankit Shah (38% Load)</option>
                                    <option>Kavya Reddy (57% Load)</option>
                                </select>
                            </div>

                            <div className="modal-actions mt-20">
                                <button className="btn-outline-gray w-100" onClick={() => setShowReassignModal(false)}>Cancel</button>
                                <button className="btn-primary w-100" onClick={() => setShowReassignModal(false)}>Confirm Reassign</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default AdminDashboard;
