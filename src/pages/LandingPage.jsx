import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

// Custom hook for counting up
const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      }
    };

    animationFrame = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [drawDashed, setDrawDashed] = useState(false);

  const nursesCount = useCountUp(500);
  const hospitalsCount = useCountUp(50);
  const patientsCount = useCountUp(10000);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const howItWorks = document.getElementById('how-it-works');
      if (howItWorks) {
        const top = howItWorks.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          setDrawDashed(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="landing-page page-transition">
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-text reveal">
            <h1>Revolutionizing Hospital Workflows with <span className="highlight-ai">AI</span></h1>
            <p>
              The intelligent mission control for modern healthcare teams.
              Reduce cognitive load, optimize shift handoffs, and ensure
              uncompromising patient care through actionable digital timelines.
            </p>
            <div className="hero-buttons">
              <button onClick={() => navigate('/select-role')} className="btn-primary shimmer-btn">Get Started</button>
              <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="btn-secondary">Learn More</a>
            </div>

            <div className="trusted-by reveal delay-3">
              <span className="trusted-text">Trusted by 500+ hospitals worldwide</span>
              <div className="avatar-group">
                <div className="avatar c1">MS</div>
                <div className="avatar c2">JH</div>
                <div className="avatar c3">MG</div>
                <div className="avatar c4">UCSF</div>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal delay-2">
            <div className="mockup-card">
              <div className="mac-bar">
                <div className="mac-dot r"></div>
                <div className="mac-dot y"></div>
                <div className="mac-dot g"></div>
              </div>
              <div className="mockup-header">
                <span className="mockup-title">Command Dashboard</span>
              </div>

              <div className="mockup-list">
                <div className="mockup-item">
                  <div className="item-info">
                    <span className="item-initial">RJ</span>
                    <div className="item-text">
                      <div className="item-name">Robert Johnson</div>
                      <div className="item-sub">ICU Bed 4</div>
                    </div>
                  </div>
                  <span className="badge badge-stable">Stable</span>
                </div>

                <div className="mockup-item">
                  <div className="item-info">
                    <span className="item-initial danger-bg">SW</span>
                    <div className="item-text">
                      <div className="item-name">Sarah Williams</div>
                      <div className="item-sub">ER Triage</div>
                    </div>
                  </div>
                  <span className="badge badge-critical">Critical</span>
                </div>

                <div className="mockup-item">
                  <div className="item-info">
                    <span className="item-initial warn-bg">MK</span>
                    <div className="item-text">
                      <div className="item-name">Michael Kim</div>
                      <div className="item-sub">Post-Op</div>
                    </div>
                  </div>
                  <span className="badge badge-pending">Pending Labs</span>
                </div>
              </div>

              <div className="mockup-stat mt-warning delay-float-1">
                <span className="stat-label">Pending Missions</span>
                <span className="stat-value">3</span>
              </div>
              <div className="mockup-stat mt-danger delay-float-2">
                <span className="stat-label">Emergency Alerts</span>
                <span className="stat-value">1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="counter-section">
          <div className="counter-item reveal delay-1">
            <div className="counter-number">
              {nursesCount}<span className="counter-plus">+</span>
            </div>
            <div className="counter-label">Active Nurses</div>
          </div>
          <div className="counter-item reveal delay-2">
            <div className="counter-number">
              {hospitalsCount}<span className="counter-plus">+</span>
            </div>
            <div className="counter-label">Hospitals Deployed</div>
          </div>
          <div className="counter-item reveal delay-3">
            <div className="counter-number">
              {patientsCount.toLocaleString()}<span className="counter-plus">+</span>
            </div>
            <div className="counter-label">Patient Timelines</div>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="section-header reveal">
          <h2>Intelligent Features</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card f-card-1 reveal delay-1">
            <div className="card-top-border"></div>
            <div className="card-badge">New</div>
            <div className="icon-wrap bg-teal"><span className="feature-icon">🤖</span></div>
            <h3>AI-Powered Task Assignment</h3>
            <p>Smart delegation based on staff workload and patient priorities instantly reducing bottlenecks.</p>
          </div>
          <div className="feature-card f-card-2 reveal delay-2">
            <div className="card-top-border"></div>
            <div className="icon-wrap bg-blue"><span className="feature-icon">🔗</span></div>
            <h3>Blockchain Care Timeline</h3>
            <p>Secure, immutable records of patient care and milestones verifying every step of the journey.</p>
          </div>
          <div className="feature-card f-card-3 reveal delay-3">
            <div className="card-top-border"></div>
            <div className="icon-wrap bg-purple"><span className="feature-icon">🔄</span></div>
            <h3>Smart Shift Handoff</h3>
            <p>Seamless transition documentation to ensure absolutely no critical patient details are lost.</p>
          </div>
          <div className="feature-card f-card-4 reveal delay-4">
            <div className="card-top-border"></div>
            <div className="icon-wrap bg-orange"><span className="feature-icon">🧠</span></div>
            <h3>Cognitive Load Monitor</h3>
            <p>Predictive fatigue alerts ensuring optimal staff performance and preventing clinical burnout.</p>
          </div>
          <div className="feature-card f-card-5 reveal delay-5">
            <div className="card-top-border"></div>
            <div className="icon-wrap bg-red"><span className="feature-icon">🚨</span></div>
            <h3>Emergency Alert System</h3>
            <p>Instant push notifications for critical patient condition changes routed instantly to the right personnel.</p>
          </div>
          <div className="feature-card f-card-6 reveal delay-6">
            <div className="card-top-border"></div>
            <div className="icon-wrap bg-green"><span className="feature-icon">📊</span></div>
            <h3>Hospital Workflow Dashboard</h3>
            <p>Real-time, actionable analytics overhead of your entire unit operations.</p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="how-it-works-section">
        <div className="section-header reveal">
          <h2>How It Works</h2>
        </div>
        <div className="steps-container">
          <div className={`steps-line ${drawDashed ? 'draw' : ''}`}></div>

          <div className="step-item reveal delay-1">
            <div className="step-circle pulse">👤</div>
            <h3>Choose Your Role</h3>
            <p>Select your designation to access personalized interfaces.</p>
          </div>
          <div className="step-item reveal delay-2">
            <div className="step-circle pulse delay-p1">🔐</div>
            <h3>Login Securely</h3>
            <p>Authenticate into the HIPAA-compliant mission environment.</p>
          </div>
          <div className="step-item reveal delay-3">
            <div className="step-circle pulse delay-p2">📈</div>
            <h3>View Dashboard</h3>
            <p>See your assigned missions, patients, and unit alerts.</p>
          </div>
          <div className="step-item reveal delay-4">
            <div className="step-circle pulse delay-p3">✔️</div>
            <h3>Perform Missions</h3>
            <p>Execute care tasks seamlessly with an integrated AI co-pilot.</p>
          </div>
        </div>
      </section>

      <section className="stats-banner reveal">
        <div className="stats-track">
          <div className="stat-banner-item">
            <span className="sb-icon">⚡</span>
            <span className="sb-text">99.9% Uptime</span>
          </div>
          <div className="stat-banner-item">
            <span className="sb-icon">🛡️</span>
            <span className="sb-text">HIPAA Compliant</span>
          </div>
          <div className="stat-banner-item">
            <span className="sb-icon">🧠</span>
            <span className="sb-text">AI Powered</span>
          </div>
          <div className="stat-banner-item">
            <span className="sb-icon">⛓️</span>
            <span className="sb-text">Blockchain Secured</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer form-footer reveal">
        <div className="footer-top-line"></div>
        <div className="footer-content">
          <div className="footer-col brand-col">
            <div className="brand">
              Care Command AI<span className="teal-dot">.</span>
            </div>
            <div className="footer-tagline">
              The future of clinical operations.
            </div>
          </div>

          <div className="footer-col nav-col">
            <div className="footer-nav">
              <a href="#features" onClick={(e) => scrollToSection(e, 'features')}>Features</a>
              <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')}>How It Works</a>
              <button className="btn-text" onClick={() => navigate('/select-role')} style={{ color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit' }}>Login</button>
            </div>
          </div>

          <div className="footer-col social-col">
            <div className="social-links">
              <span className="social-icon">𝕏</span>
              <span className="social-icon">in</span>
              <span className="social-icon">Gh</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="copy">&copy; {new Date().getFullYear()} Care Command AI. All rights reserved.</span>
          <button className="back-to-top" onClick={scrollToTop}>↑ Back to top</button>
        </div>
      </footer>

      {scrolled && (
        <button className="floating-scroll-top btn-primary" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
};

export default LandingPage;
