import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './GlobalNavbar.css';

const GlobalNavbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Only show on Landing Page
    if (location.pathname !== '/') {
        return null;
    }

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToHash = (hash) => {
        setMobileMenuOpen(false);
        const element = document.getElementById(hash);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`global-navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">

                <div className="nav-brand" onClick={() => navigate('/')}>
                    Care Command AI<span className="teal-dot">.</span>
                </div>

                <div className="nav-links desktop-only">
                    <button className="nav-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
                    <button className="nav-link" onClick={() => scrollToHash('features')}>Features</button>
                    <button className="nav-link" onClick={() => scrollToHash('how-it-works')}>How It Works</button>
                    <button className="nav-link" onClick={() => scrollToHash('about')}>About</button>
                </div>

                <div className="nav-actions desktop-only">
                    <button className="btn-primary" onClick={() => navigate('/select-role')}>Get Started</button>
                </div>

                <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <span className="hamburger">☰</span>
                </div>

            </div>

            <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                <button className="nav-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
                <button className="nav-link" onClick={() => scrollToHash('features')}>Features</button>
                <button className="nav-link" onClick={() => scrollToHash('how-it-works')}>How It Works</button>
                <button className="nav-link" onClick={() => scrollToHash('about')}>About</button>
                <button className="btn-primary mt-20" onClick={() => navigate('/select-role')}>Get Started</button>
            </div>

        </nav>
    );
};

export default GlobalNavbar;
