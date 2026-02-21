import React, { useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import './NurseManagementPage.css';

const NurseManagementPage = () => {
    const [showToast, setShowToast] = useState(false);

    const nurses = [
        { id: 'N-101', name: 'Sarah Johnson', initials: 'SJ', dept: 'ICU', tags: ['Surgical', 'Trauma'], shift: 'Morning', patients: 6, load: 68, status: 'On Duty', statusColor: 'green' },
        { id: 'N-102', name: 'Meena Kumar', initials: 'MK', dept: 'Cardiac', tags: ['CCU', 'Pediatric'], shift: 'Morning', patients: 5, load: 45, status: 'On Duty', statusColor: 'green' },
        { id: 'N-103', name: 'Ravi Singh', initials: 'RS', dept: 'General', tags: ['Elderly', 'Rehab'], shift: 'Morning', patients: 7, load: 82, status: 'On Duty', statusColor: 'green' },
        { id: 'N-104', name: 'Priya Nair', initials: 'PN', dept: 'Emergency', tags: ['Trauma', 'Triage'], shift: 'Evening', patients: 8, load: 91, status: 'On Duty', statusColor: 'green' },
        { id: 'N-105', name: 'Ankit Shah', initials: 'AS', dept: 'Pediatric', tags: ['NICU'], shift: 'Night', patients: 0, load: 0, status: 'Off Duty', statusColor: 'gray' },
        { id: 'N-106', name: 'Kavya Reddy', initials: 'KR', dept: 'Surgery', tags: ['OR', 'Recovery'], shift: 'Morning', patients: 3, load: 45, status: 'On Break', statusColor: 'orange' }
    ];

    const handleAssign = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="main-content">

                {showToast && (
                    <div className="toast-notification">✅ Assignment successfully created</div>
                )}

                <header className="page-header flex-header">
                    <div>
                        <h1>Nurse Management</h1>
                        <p>Manage staff assignments and workload</p>
                    </div>
                    <button className="btn-primary">+ Add New Nurse</button>
                </header>

                <section className="search-filter-bar">
                    <div className="search-input-wrap">
                        <span className="search-icon">🔍</span>
                        <input type="text" placeholder="Search nurse by name or ID..." className="form-input" />
                    </div>

                    <div className="filters-wrap">
                        <select className="form-input filter-select">
                            <option>All Departments</option>
                            <option>ICU</option>
                            <option>Cardiac</option>
                            <option>Emergency</option>
                        </select>
                        <select className="form-input filter-select">
                            <option>Any Status</option>
                            <option>On Duty</option>
                            <option>Off Duty</option>
                            <option>On Break</option>
                        </select>
                        <select className="form-input filter-select">
                            <option>Any Load</option>
                            <option>&gt; 80% (High)</option>
                            <option>40-80% (Moderate)</option>
                            <option>&lt; 40% (Low)</option>
                        </select>
                    </div>
                </section>

                <div className="management-grid">

                    <div className="nurses-cards-grid">
                        {nurses.map((nurse, idx) => (
                            <div key={idx} className="nurse-profile-card">
                                <div className="card-top">
                                    <div className="avatar-circle">{nurse.initials}</div>
                                    <div className="name-badge">
                                        <h3>{nurse.name}</h3>
                                        <span className="emp-id">ID: {nurse.id}</span>
                                    </div>
                                    <span className={`status-dot ${nurse.statusColor}`}></span>
                                </div>

                                <div className="dept-tags mt-15">
                                    <span className="dept-badge">{nurse.dept}</span>
                                    {nurse.tags.map(tag => (
                                        <span key={tag} className="spec-tag">{tag}</span>
                                    ))}
                                </div>

                                <div className="card-stats mt-20">
                                    <div className="stat-col">
                                        <span className="label">Shift</span>
                                        <strong>{nurse.shift}</strong>
                                    </div>
                                    <div className="stat-col">
                                        <span className="label">Patients</span>
                                        <strong>{nurse.patients}</strong>
                                    </div>
                                    <div className="stat-col">
                                        <span className="label">Status</span>
                                        <strong className={`status-text-${nurse.statusColor}`}>{nurse.status}</strong>
                                    </div>
                                </div>

                                <div className="load-container mt-15">
                                    <div className="load-header">
                                        <span className="label">Current Load</span>
                                        <strong>{nurse.load}%</strong>
                                    </div>
                                    <div className="load-bar-bg">
                                        <div
                                            className={`load-bar-fill ${nurse.load > 80 ? 'bg-red' : nurse.load > 50 ? 'bg-orange' : 'bg-green'}`}
                                            style={{ width: `${nurse.load}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="card-actions mt-20">
                                    <button className="btn-outline-teal w-100">View Details</button>
                                    <button className="btn-primary w-100">Manage</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <aside className="assignment-panel">
                        <div className="panel-card fixed-panel">
                            <h3>Quick Assignment</h3>
                            <p className="subtitle">Assign new patients instantly</p>

                            <div className="form-group mt-20">
                                <label>Select Nurse</label>
                                <select className="form-input">
                                    <option>-- Select Available Nurse --</option>
                                    <option>Sarah Johnson (ICU)</option>
                                    <option>Meena Kumar (Cardiac)</option>
                                    <option>Kavya Reddy (Surgery)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Select Patient</label>
                                <select className="form-input">
                                    <option>-- Select Pending Patient --</option>
                                    <option>Rahul Verma (Cardiac)</option>
                                    <option>Sneha Patil (General)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Select Ward/Room</label>
                                <select className="form-input">
                                    <option>-- Assign to Room --</option>
                                    <option>Cardiac Ward - Room 204</option>
                                    <option>General Ward A - Room 112</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Priority Level</label>
                                <select className="form-input">
                                    <option>🔴 Critical (Immediate)</option>
                                    <option>🟡 Moderate (Within 1h)</option>
                                    <option>🟢 Routine (Standard)</option>
                                </select>
                            </div>

                            <button className="btn-primary w-100 mt-15" onClick={handleAssign}>Assign Now</button>

                            <div className="recent-assignments mt-20">
                                <h4>Recent Assignments</h4>
                                <div className="mini-feed">
                                    <div className="feed-item">
                                        <span className="dot bg-green"></span>
                                        <p><strong>Priya Nair</strong> assigned to Room 301</p>
                                    </div>
                                    <div className="feed-item">
                                        <span className="dot bg-blue"></span>
                                        <p><strong>Ravi Singh</strong> reassigned to Emergency</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    );
};

export default NurseManagementPage;
