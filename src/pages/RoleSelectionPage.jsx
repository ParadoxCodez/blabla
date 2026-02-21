import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './RoleSelectionPage.css';

const RoleCard = ({ role, title, icon, description, tag, delayClass, onClick }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Normalize coordinates from -1 to 1 based on center
        const xPct = (x / rect.width - 0.5) * 2;
        const yPct = (y / rect.height - 0.5) * 2;

        // Apply 3D rotation, negative Y-axis for correct mapping
        // Scale slightly to make room for shadow
        card.style.transform = `perspective(1000px) rotateX(${yPct * -10}deg) rotateY(${xPct * 10}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        // reset cleanly
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    return (
        <div
            ref={cardRef}
            className={`role-card ${role} ${delayClass}`}
            onClick={() => onClick(role, title)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="card-content">
                <div className="role-icon-wrap">
                    <span className="emoji-inner">{icon}</span>
                </div>
                <h2>{title}</h2>
                <p>{description}</p>
                <div>
                    <span className="role-tag">{tag}</span>
                </div>
            </div>
            <div className="card-arrow">→</div>
        </div>
    );
};

const RoleSelectionPage = () => {
    const navigate = useNavigate();

    const handleRoleSelect = (roleKey, roleTitle) => {
        navigate('/login', { state: { role: roleKey.toLowerCase() } });
    };

    const handleBack = () => {
        navigate('/');
    };

    return (
        <div className="role-page page-transition">
            <div className="role-header">
                <div className="access-badge">
                    <span>🏥</span> Secure Access Portal
                </div>
                <h1>
                    Who Are You?
                    <div className="heading-underline"></div>
                </h1>
                <p>Select your role to continue into the command center</p>
            </div>

            <div className="roles-grid">
                <RoleCard
                    role="Nurse"
                    title="Nurse"
                    icon="👩‍⚕️"
                    description="Manage patient missions, orchestrate care priorities, and streamline your shift handoffs."
                    tag="Clinical Staff"
                    delayClass="stagger-1"
                    onClick={handleRoleSelect}
                />
                <RoleCard
                    role="Doctor"
                    title="Physician"
                    icon="👨‍⚕️"
                    description="Update patient plans, monitor real-time labs, and issue direct critical care orders."
                    tag="Medical Team"
                    delayClass="stagger-2"
                    onClick={handleRoleSelect}
                />
                <RoleCard
                    role="Patient"
                    title="Patient"
                    icon="🧑"
                    description="View your active care timeline, upcoming procedures, and securely access medical history."
                    tag="Care Recipient"
                    delayClass="stagger-3"
                    onClick={handleRoleSelect}
                />
                <RoleCard
                    role="Admin"
                    title="Administrator"
                    icon="🧑‍💼"
                    description="Monitor hospital floor traffic, manage resource allocation, and view unit analytics."
                    tag="Management"
                    delayClass="stagger-4"
                    onClick={handleRoleSelect}
                />
            </div>

            <div className="role-footer stagger-4">
                <div className="security-text">
                    🔒 All connections are encrypted and HIPAA compliant
                </div>
                <button className="btn-back" onClick={handleBack}>
                    ← Back to Landing
                </button>
            </div>
        </div>
    );
};

export default RoleSelectionPage;
