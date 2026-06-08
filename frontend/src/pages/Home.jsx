import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, BarChart3, Clock, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content animate-fade-in-up">
            <div className="hero__badge">
              <ShieldCheck size={16} className="text-gold" />
              Official Government Portal
            </div>
            <h1 className="hero__title">
              AI-Based Digital Governance System for <span>Tamil Nadu</span>
            </h1>
            <p className="hero__desc">
              One connected platform for citizens, officers, ministers, and the Chief Minister. 
              Submit complaints, track resolutions in real-time, and experience a new era of data-driven, 
              AI-powered public service.
            </p>
            <div className="hero__actions">
              <Link to="/submit-complaint" className="hero__btn-primary">
                Submit a Complaint <ArrowRight size={20} />
              </Link>
              <Link to="/track-complaint" className="hero__btn-secondary">
                Track Status
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-bar__grid">
            <div className="animate-fade-in stagger-children">
              <div className="stats-bar__number">1.2M+</div>
              <div className="stats-bar__label">Complaints Resolved</div>
            </div>
            <div className="animate-fade-in stagger-children" style={{ animationDelay: '0.1s' }}>
              <div className="stats-bar__number">48h</div>
              <div className="stats-bar__label">Average Resolution Time</div>
            </div>
            <div className="animate-fade-in stagger-children" style={{ animationDelay: '0.2s' }}>
              <div className="stats-bar__number">38</div>
              <div className="stats-bar__label">Districts Connected</div>
            </div>
            <div className="animate-fade-in stagger-children" style={{ animationDelay: '0.3s' }}>
              <div className="stats-bar__number">100%</div>
              <div className="stats-bar__label">Tracking Transparency</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title text-center">Transforming Public Service</h2>
          <p className="section-subtitle text-center">
            Our AI-powered platform ensures your voice is heard, routed correctly, and acted upon without delay.
          </p>

          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-card__icon">
                <Zap size={28} />
              </div>
              <h3 className="feature-card__title">Faster Resolution</h3>
              <p className="feature-card__desc">
                Complaints are automatically routed to the exact concerned officer, bypassing bureaucratic delays.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">
                <ShieldCheck size={28} />
              </div>
              <h3 className="feature-card__title">Full Transparency</h3>
              <p className="feature-card__desc">
                Track your complaint at every stage. See exactly who is handling it and when it will be resolved.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">
                <BarChart3 size={28} />
              </div>
              <h3 className="feature-card__title">Real-Time Dashboards</h3>
              <p className="feature-card__desc">
                Ministers and the CM monitor department performance live, ensuring accountability across the state.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <p className="section-subtitle text-center">
            A simple, connected process designed for citizen convenience.
          </p>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-card__number">1</div>
              <h4 className="step-card__title">Submit</h4>
              <p className="step-card__desc">Lodge your grievance via web or mobile.</p>
            </div>
            <div className="step-card">
              <div className="step-card__number">2</div>
              <h4 className="step-card__title">AI Analysis</h4>
              <p className="step-card__desc">Our system categorizes and routes the issue instantly.</p>
            </div>
            <div className="step-card">
              <div className="step-card__number">3</div>
              <h4 className="step-card__title">Action</h4>
              <p className="step-card__desc">The assigned district officer resolves the problem.</p>
            </div>
            <div className="step-card">
              <div className="step-card__number">4</div>
              <h4 className="step-card__title">Feedback</h4>
              <p className="step-card__desc">You confirm resolution and rate the service.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
