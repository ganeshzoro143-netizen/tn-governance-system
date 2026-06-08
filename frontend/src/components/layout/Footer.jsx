import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-name">TN Digital Governance System</div>
            <p className="footer__brand-desc">
              An AI-powered initiative by the Government of Tamil Nadu to ensure faster public grievance redressal, transparency, and data-driven governance.
            </p>
          </div>
          
          <div>
            <h4 className="footer__heading">Citizens</h4>
            <ul>
              <li><Link to="/submit-complaint" className="footer__link">Submit a Complaint</Link></li>
              <li><Link to="/track-complaint" className="footer__link">Track Status</Link></li>
              <li><Link to="/benefits" className="footer__link">Citizen Benefits</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="footer__heading">Platform</h4>
            <ul>
              <li><Link to="/ai-routing" className="footer__link">How AI Routing Works</Link></li>
              <li><Link to="/alerts" className="footer__link">Public Issue Alerts</Link></li>
              <li><Link to="/hierarchy" className="footer__link">Department Hierarchy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="footer__heading">Officials</h4>
            <ul>
              <li><Link to="/login" className="footer__link">Officer Portal</Link></li>
              <li><Link to="/login" className="footer__link">Minister Dashboard</Link></li>
              <li><Link to="/login" className="footer__link">CM Dashboard</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Government of Tamil Nadu. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Terms of Service</a>
            <a href="#" className="footer__link">Accessibility Statement</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
