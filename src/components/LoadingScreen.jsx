import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onComplete }) => {
    const [fade, setFade] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setFade(true);
            setTimeout(() => {
                onComplete();
            }, 500); // 500ms for fade out animation
        }, 2000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className={`loading-screen ${fade ? 'fade-out' : ''}`}>
            <div className="loading-content">
                <h1 className="brand-logo">Care Command AI<span className="teal-dot">.</span></h1>

                <div className="shimmer-bar">
                    <div className="shimmer-fill"></div>
                </div>

                <div className="spinner-ring"></div>

                <p className="loading-tagline">Initializing Care Command System...</p>
            </div>
        </div>
    );
};

export default LoadingScreen;
