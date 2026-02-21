import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ReliefBreakPage.css';
import { showToast } from '../../components/NotificationToast';

const ReliefBreakPage = () => {
    const navigate = useNavigate();
    const [phase, setPhase] = useState('Breathe In... (4s)');
    const [phaseColor, setPhaseColor] = useState('inhale');
    const [breakTime, setBreakTime] = useState(300); // 5 mins
    const [drankWater, setDrankWater] = useState(false);
    const [isBreathing, setIsBreathing] = useState(false);
    const [round, setRound] = useState(1);

    const quotes = [
        '"You are making a difference in someone\'s life today." - For Sarah, and every nurse 👩‍⚕️',
        '"A nurse is one who opens the eyes of a newborn and gently closes the eyes of a dying man." - Unknown',
        '"Nurses dispense comfort, compassion, and caring without even a prescription." - Val Saintsbury',
        '"Every nurse was drawn to nursing because of a desire to care, to serve, or to help." - Christina Feist-Heilmeier'
    ];
    const [quoteIndex, setQuoteIndex] = useState(0);

    const handleRefreshQuote = () => {
        setQuoteIndex((prev) => (prev + 1) % quotes.length);
    };

    // Breathing Cycle
    useEffect(() => {
        let timer;
        if (!isBreathing) {
            setPhase('Ready');
            setPhaseColor('ready');
            return;
        }
        const inhale = () => {
            setPhase('Breathe In... (4s)');
            setPhaseColor('inhale');
            timer = setTimeout(hold, 4000);
        };
        const hold = () => {
            setPhase('Hold... (2s)');
            setPhaseColor('hold');
            timer = setTimeout(exhale, 2000);
        };
        const exhale = () => {
            setPhase('Breathe Out... (6s)');
            setPhaseColor('exhale');
            timer = setTimeout(inhale, 6000);
            timer = setTimeout(() => {
                setRound(prev => (prev >= 5 ? 1 : prev + 1));
                if (round >= 5) {
                    setIsBreathing(false);
                    setPhase('Session Complete');
                    setRound(1);
                } else {
                    inhale();
                }
            }, 6000);
        };
        inhale();
        return () => clearTimeout(timer);
    }, [isBreathing, round]);

    // Break Countdown
    useEffect(() => {
        const interval = setInterval(() => {
            setBreakTime(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `0${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleWaterClick = () => {
        setDrankWater(true);
        showToast('success', 'Hydration', 'Great job! 💧');
        setTimeout(() => setDrankWater(false), 2000); // Reset after animation
    };

    const handleMoodClick = (emoji) => {
        if (emoji === '😫') setMoodMsg("That sounds tough. Please request help if needed.");
        else if (emoji === '😊') setMoodMsg("Great! Keep up the amazing work!");
        else setMoodMsg("Thank you for sharing. Remember to pace yourself.");
    };

    return (
        <div className="relief-break-page">
            <div className="relief-container">

                <header className="relief-header">
                    <h1>😌 Time for a Well-Deserved Break</h1>
                    <p className="subtitle">You've been working hard. Take 5 minutes for yourself.</p>
                    <div className="suggested-timer">Next break suggested in: 00:00</div>
                </header>

                <main className="relief-main">

                    <div className="relief-layout">
                        <div className="relief-left">

                            <section className="breathing-widget">
                                <div className={`breathing-circle ${phaseColor}`}>
                                    <span>{phase}</span>
                                </div>
                                <div className="breathing-controls">
                                    <button className="btn-breathe" onClick={() => setIsBreathing(!isBreathing)}>
                                        {isBreathing ? 'Stop Exercise' : 'Start Breathing Exercise'}
                                    </button>
                                    <span className="session-counter">Round {isBreathing ? round : 0} of 5</span>
                                </div>
                            </section>

                            <section className="motivation-section">
                                <div className="quote-card fade-in" key={quoteIndex}>
                                    <span className="quote-icon">💬</span>
                                    <p>{quotes[quoteIndex].split(' - ')[0]}</p>
                                    <span className="author">- {quotes[quoteIndex].split(' - ')[1]}</span>
                                </div>
                                <button className="btn-refresh-quote" onClick={handleRefreshQuote}>Refresh Quote</button>
                            </section>

                        </div>

                        <div className="relief-right">

                            <section className="break-timer-card">
                                <h3>Break ends in:</h3>
                                <div className="large-countdown">{formatTime(breakTime)}</div>
                                <div className="timer-progress-bg">
                                    <div className="timer-progress-fill" style={{ width: `${(breakTime / 300) * 100}%` }}></div>
                                </div>
                                {breakTime === 0 && (
                                    <div className="break-complete-msg fade-in">Break complete! Ready to continue?</div>
                                )}
                                <div className="timer-actions">
                                    <button className="btn-soft" onClick={() => setBreakTime(prev => prev + 120)}>Extend Break (2 min)</button>
                                    <button className="btn-solid" onClick={() => navigate('/nurse-dashboard')}>Return to Dashboard</button>
                                </div>
                            </section>

                            <section className="quick-activities">
                                <h3>Quick Relief Activities</h3>
                                <div className="activities-grid">

                                    <div className="activity-card">
                                        <h4>🧘 2-Minute Mindfulness</h4>
                                        <p>Close your eyes and focus on your breath</p>
                                        <button className="btn-act mt-10">Start 2:00 Timer</button>
                                    </div>

                                    <div className="activity-card">
                                        <h4>💪 Desk Stretches</h4>
                                        <p>Simple stretches you can do right now</p>
                                        <ul className="stretch-list">
                                            <li>🙆 Neck rolls</li>
                                            <li>🙋 Shoulder shrugs</li>
                                            <li>🤸 Wrist circles</li>
                                            <li>👀 Eye rest (20-20-20 rule)</li>
                                        </ul>
                                    </div>

                                    <div className="activity-card relative">
                                        <h4>☕ Hydration Reminder</h4>
                                        <p>When did you last drink water?</p>
                                        <button className="btn-act mt-10" onClick={handleWaterClick}>
                                            I drank water! 💧
                                        </button>
                                        {drankWater && <div className="water-confetti">🎉</div>}
                                    </div>

                                    <div className="activity-card">
                                        <h4>💬 Connect with Colleague</h4>
                                        <p>Nearby nurses on break:</p>
                                        <div className="colleague-avatars">
                                            <div className="c-avatar bg-blue">MK</div>
                                            <div className="c-avatar bg-teal">RS</div>
                                        </div>
                                        <button className="btn-act mt-10">Join Break Room</button>
                                    </div>

                                </div>
                            </section>

                            <section className="mood-check-widget">
                                <h3>How are you feeling?</h3>
                                <div className="mood-buttons">
                                    <button onClick={() => handleMoodClick('😫')}>😫</button>
                                    <button onClick={() => handleMoodClick('😔')}>😔</button>
                                    <button onClick={() => handleMoodClick('😐')}>😐</button>
                                    <button onClick={() => handleMoodClick('🙂')}>🙂</button>
                                    <button onClick={() => handleMoodClick('😊')}>😊</button>
                                </div>
                                {moodMsg && <p className="mood-msg fade-in">{moodMsg}</p>}
                            </section>

                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
};

export default ReliefBreakPage;
