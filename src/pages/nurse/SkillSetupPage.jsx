import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SkillSetupPage.css';
import { showToast } from '../../components/NotificationToast';

const SkillSetupPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [shiftPref, setShiftPref] = useState('Morning');
    const [saving, setSaving] = useState(false);

    const toggleSkill = (skill) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            setSelectedSkills([...selectedSkills, skill]);
        }
    };

    const skills = [
        { icon: '🏥', name: 'ICU Monitoring', desc: 'Intensive care and critical patient monitoring' },
        { icon: '🚨', name: 'Emergency Care', desc: 'Rapid response and emergency procedures' },
        { icon: '👶', name: 'Pediatric Care', desc: 'Child and infant patient care' },
        { icon: '💊', name: 'Medicine Admin', desc: 'Safe drug administration and tracking' },
        { icon: '🩹', name: 'Wound Dressing', desc: 'Wound care and dressing procedures' },
        { icon: '🔬', name: 'Surgery Assist', desc: 'Pre and post surgery support' },
        { icon: '❤️', name: 'Cardiac Care', desc: 'Heart condition monitoring and care' },
        { icon: '🧠', name: 'Neuro Care', desc: 'Brain and nervous system patient care' },
        { icon: '💉', name: 'IV & Catheter', desc: 'IV insertion and catheter management' },
        { icon: '🤱', name: 'Maternity Care', desc: 'Labor, delivery, and postnatal care' },
        { icon: '🦴', name: 'Orthopedic Care', desc: 'Bone and joint recovery support' },
        { icon: '🧓', name: 'Geriatric Care', desc: 'Elderly patient specialized care' }
    ];

    const handleSave = () => {
        if (selectedSkills.length === 0) {
            showToast('error', 'Select Skills', 'Please select at least one expertise area.');
            return;
        }
        setSaving(true);
        showToast('success', 'Profile Saved', '👤 Profile Saved!');
        setTimeout(() => {
            navigate('/nurse-dashboard');
        }, 2000);
    };

    return (
        <div className="skill-setup-page">

            <header className="setup-header">
                <h2 className="setup-logo">Care Command AI</h2>
                <div className="progress-indicator">
                    Step {step} of 2
                    <div className="progress-track">
                        <div className="progress-fill" style={{ width: step === 1 ? '50%' : '100%' }}></div>
                    </div>
                </div>
            </header>

            <main className="setup-main">

                {step === 1 && (
                    <div className="welcome-step fade-in">
                        <div className="welcome-icon">👋</div>
                        <h1>Welcome, Sarah!</h1>
                        <p>Let's set up your expertise profile</p>
                        <p className="desc-text">This helps us assign you the right patients and missions</p>
                        <button className="btn-primary-large mt-30" onClick={() => setStep(2)}>Get Started</button>
                    </div>
                )}

                {step === 2 && !saving && (
                    <div className="skills-step fade-in">

                        <div className="step-title">
                            <h1>Select Your Expertise Areas</h1>
                            <p>Choose all that apply to your experience</p>
                        </div>

                        <div className="skills-grid">
                            {skills.map((skill, idx) => (
                                <div
                                    key={idx}
                                    className={`skill-card ${selectedSkills.includes(skill.name) ? 'selected' : ''}`}
                                    onClick={() => toggleSkill(skill.name)}
                                >
                                    <div className="s-icon">{skill.icon}</div>
                                    <h3>{skill.name}</h3>
                                    <p>{skill.desc}</p>
                                    {selectedSkills.includes(skill.name) && <div className="check-mark">✓</div>}
                                </div>
                            ))}
                        </div>

                        <div className="extra-settings">
                            <section className="setting-block">
                                <h3>Experience Level</h3>
                                <div className="radio-pills">
                                    <label><input type="radio" name="exp" /> <span className="pill">🌱 Junior (0-2y)</span></label>
                                    <label><input type="radio" name="exp" /> <span className="pill">🌿 Mid-Level (2-5y)</span></label>
                                    <label><input type="radio" name="exp" defaultChecked /> <span className="pill">🌳 Senior (5-10y)</span></label>
                                    <label><input type="radio" name="exp" /> <span className="pill">⭐ Expert (10y+)</span></label>
                                </div>
                            </section>

                            <section className="setting-block">
                                <h3>Department Selection</h3>
                                <select className="form-input setup-select">
                                    <option>Select primary department</option>
                                    <option>ICU Ward</option>
                                    <option>Emergency</option>
                                    <option>General Ward</option>
                                    <option>Pediatric Ward</option>
                                    <option>Surgery Ward</option>
                                </select>
                            </section>

                            <section className="setting-block">
                                <h3>Shift Preference</h3>
                                <div className="toggle-group">
                                    <button className={`toggle-btn ${shiftPref === 'Morning' ? 'active' : ''}`} onClick={() => setShiftPref('Morning')}>🌅 Morning</button>
                                    <button className={`toggle-btn ${shiftPref === 'Evening' ? 'active' : ''}`} onClick={() => setShiftPref('Evening')}>🌆 Evening</button>
                                    <button className={`toggle-btn ${shiftPref === 'Night' ? 'active' : ''}`} onClick={() => setShiftPref('Night')}>🌙 Night</button>
                                </div>
                            </section>
                        </div>

                        <div className="bottom-actions">
                            <button className="btn-skip" onClick={() => navigate('/nurse-dashboard')}>Skip for Now</button>
                            <button className="btn-primary-large" onClick={handleSave}>Save My Profile</button>
                        </div>

                    </div>
                )}

                {saving && (
                    <div className="success-overlay fade-in">
                        <div className="success-icon">✅</div>
                        <h2>Profile Created!</h2>
                        <p>Redirecting to dashboard...</p>
                    </div>
                )}

            </main>
        </div>
    );
};

export default SkillSetupPage;
