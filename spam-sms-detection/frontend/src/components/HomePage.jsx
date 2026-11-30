// SpamShield AI Homepage Component
// Professional cybersecurity-themed landing page

import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Your Messages. Your Security. Our Intelligence.
              </h1>
              <p className="hero-tagline">Detect spam. Block threats. Stay safe.</p>
              <p className="hero-description">
                Detect suspicious SMS messages using machine learning and get helpful guidance to stay safer online.
              </p>
              <div className="hero-buttons">
                <Link to="/detect" className="btn btn-primary">
                  Check a Message
                </Link>
                <Link to="/assistant" className="btn btn-secondary">
                  Explore AI Assistant
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="sms-scanner-graphic">
                <svg width="320" height="320" viewBox="0 0 320 320" className="scanner-svg">
                  <defs>
                    <linearGradient id="scanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.8"/>
                      <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#67E8F9" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Phone Frame */}
                  <rect x="80" y="40" width="160" height="280" rx="20" 
                        fill="rgba(11, 18, 32, 0.8)" 
                        stroke="#67E8F9" 
                        strokeWidth="2"/>
                  
                  {/* Screen */}
                  <rect x="90" y="60" width="140" height="240" rx="8" 
                        fill="rgba(30, 41, 59, 0.6)"/>
                  
                  {/* SMS Message Bubble 1 (Legitimate) */}
                  <rect x="100" y="80" width="100" height="40" rx="8" 
                        fill="rgba(103, 232, 249, 0.2)" 
                        stroke="#67E8F9" 
                        strokeWidth="1"/>
                  <text x="110" y="95" fill="#67E8F9" fontSize="10" fontFamily="monospace">
                    <tspan x="110" dy="0">Hi! Let's meet</tspan>
                    <tspan x="110" dy="12">at 5pm today</tspan>
                  </text>
                  <circle cx="210" cy="100" r="8" fill="#22c55e" className="result-indicator"/>
                  <text x="205" y="104" fill="#fff" fontSize="10" fontWeight="bold">✓</text>
                  
                  {/* SMS Message Bubble 2 (Spam - Being Scanned) */}
                  <rect x="100" y="140" width="120" height="50" rx="8" 
                        fill="rgba(239, 68, 68, 0.2)" 
                        stroke="#ef4444" 
                        strokeWidth="1"
                        className="scanning-message"/>
                  <text x="105" y="155" fill="#ef4444" fontSize="9" fontFamily="monospace">
                    <tspan x="105" dy="0">FREE! Win $1000!</tspan>
                    <tspan x="105" dy="11">Click here NOW!</tspan>
                    <tspan x="105" dy="11">Limited offer!</tspan>
                  </text>
                  
                  {/* Scanning Line Animation */}
                  <rect x="100" y="140" width="120" height="3" fill="url(#scanGradient)" className="scan-line"/>
                  
                  {/* Spam Indicator */}
                  <circle cx="210" cy="165" r="8" fill="#ef4444" className="spam-indicator"/>
                  <text x="205" y="169" fill="#fff" fontSize="12" fontWeight="bold">!</text>
                  
                  {/* SMS Message Bubble 3 (Legitimate) */}
                  <rect x="100" y="210" width="110" height="40" rx="8" 
                        fill="rgba(103, 232, 249, 0.2)" 
                        stroke="#67E8F9" 
                        strokeWidth="1"/>
                  <text x="110" y="225" fill="#67E8F9" fontSize="10" fontFamily="monospace">
                    <tspan x="110" dy="0">Thanks for</tspan>
                    <tspan x="110" dy="12">your help!</tspan>
                  </text>
                  <circle cx="215" cy="230" r="8" fill="#22c55e" className="result-indicator"/>
                  <text x="210" y="234" fill="#fff" fontSize="10" fontWeight="bold">✓</text>
                  
                  {/* Shield Protection Overlay */}
                  <g className="shield-overlay">
                    <path d="M160 260 L180 270 L180 290 Q180 300 160 310 Q140 300 140 290 L140 270 Z" 
                          fill="rgba(103, 232, 249, 0.3)" 
                          stroke="#67E8F9" 
                          strokeWidth="1.5"/>
                    <circle cx="160" cy="285" r="6" fill="#67E8F9"/>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Smarter Protection for Your Messages</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <path d="M20 8 L28 12 L28 20 Q28 28 20 32 Q12 28 12 20 L12 12 Z" fill="none" stroke="#67E8F9" strokeWidth="2"/>
                  <circle cx="20" cy="20" r="3" fill="#67E8F9"/>
                </svg>
              </div>
              <h3 className="feature-title">AI-Powered SMS Detection</h3>
              <p className="feature-description">
                Advanced machine learning algorithms analyze message patterns to identify potential spam and threats.
              </p>
              <Link to="/detect" className="feature-link">Try Detection →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <path d="M15 20 L18 23 L25 16" stroke="#67E8F9" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <circle cx="20" cy="12" r="2" fill="#67E8F9"/>
                </svg>
              </div>
              <h3 className="feature-title">Instant Spam Analysis</h3>
              <p className="feature-description">
                Get immediate results with confidence scores and detailed explanations for each message analyzed.
              </p>
              <Link to="/detect" className="feature-link">Analyze Message →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <rect x="12" y="10" width="16" height="20" rx="2" fill="none" stroke="#67E8F9" strokeWidth="2"/>
                  <line x1="16" y1="16" x2="24" y2="16" stroke="#67E8F9" strokeWidth="1.5"/>
                  <line x1="16" y1="20" x2="22" y2="20" stroke="#67E8F9" strokeWidth="1.5"/>
                  <line x1="16" y1="24" x2="20" y2="24" stroke="#67E8F9" strokeWidth="1.5"/>
                </svg>
              </div>
              <h3 className="feature-title">Prediction History</h3>
              <p className="feature-description">
                Track all your message analyses with timestamps, confidence scores, and detailed prediction history.
              </p>
              <Link to="/history" className="feature-link">View History →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <rect x="10" y="12" width="20" height="16" rx="2" fill="none" stroke="#67E8F9" strokeWidth="2"/>
                  <line x1="14" y1="18" x2="26" y2="18" stroke="#67E8F9" strokeWidth="1.5"/>
                  <line x1="14" y1="22" x2="22" y2="22" stroke="#67E8F9" strokeWidth="1.5"/>
                  <circle cx="26" cy="10" r="3" fill="#67E8F9"/>
                </svg>
              </div>
              <h3 className="feature-title">Analytics Dashboard</h3>
              <p className="feature-description">
                Monitor spam trends, view statistics, and track model performance with comprehensive analytics.
              </p>
              <Link to="/dashboard" className="feature-link">View Dashboard →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <circle cx="20" cy="15" r="6" fill="none" stroke="#67E8F9" strokeWidth="2"/>
                  <path d="M14 25 Q20 30 26 25" stroke="#67E8F9" strokeWidth="2" fill="none"/>
                  <circle cx="17" cy="13" r="1.5" fill="#67E8F9"/>
                  <circle cx="23" cy="13" r="1.5" fill="#67E8F9"/>
                </svg>
              </div>
              <h3 className="feature-title">AI Cybersecurity Assistant</h3>
              <p className="feature-description">
                Get personalized guidance and learn about cybersecurity best practices from our intelligent assistant.
              </p>
              <Link to="/assistant" className="feature-link">Ask Assistant →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="rgba(103, 232, 249, 0.1)" stroke="#67E8F9" strokeWidth="2"/>
                  <path d="M20 10 L25 14 L25 20 Q25 24 20 27 Q15 24 15 20 L15 14 Z" fill="none" stroke="#67E8F9" strokeWidth="2"/>
                  <path d="M18 20 L19 21 L22 18" stroke="#67E8F9" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="2" fill="#67E8F9" opacity="0.6"/>
                  <circle cx="28" cy="28" r="2" fill="#67E8F9" opacity="0.6"/>
                </svg>
              </div>
              <h3 className="feature-title">Privacy & Safety Tips</h3>
              <p className="feature-description">
                Learn essential security practices to protect yourself from phishing, scams, and cyber threats.
              </p>
              <Link to="/assistant" className="feature-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <h2 className="section-title">How SpamShield AI Works</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Enter an SMS Message</h4>
                <p>Paste or type any SMS message you want to analyze for potential spam or threats.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>AI Analysis</h4>
                <p>Our trained machine-learning model analyzes the message text using advanced pattern recognition.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Get Results</h4>
                <p>Receive an instant Spam or Ham prediction with confidence score and detailed explanation.</p>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Learn & Stay Safe</h4>
                <p>Review results, understand suspicious patterns, and learn how to protect yourself from threats.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;