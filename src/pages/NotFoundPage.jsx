import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="not-found-page page-wrapper">
            <div className="nf-content slide-up">
                <h1 className="nf-title">404</h1>
                <h2 className="nf-subtitle">Oops! Page not found</h2>
                <p className="nf-text">The page you're looking for doesn't exist</p>
                <div className="nf-icon">🏥</div>

                <div className="nf-actions">
                    <button className="btn-outlined nf-btn" onClick={() => navigate('/')}>Go back to Home</button>
                    <button className="btn-primary nf-btn" onClick={() => navigate('/select-role')}>Go to Dashboard</button>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
