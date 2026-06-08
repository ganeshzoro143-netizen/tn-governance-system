import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Submit Complaint', path: '/submit-complaint' },
    { name: 'Track Status', path: '/track-complaint' },
    { name: 'AI Routing', path: '/ai-routing' },
    { name: 'Alerts', path: '/alerts' },
  ];

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <div className="header__emblem">TN</div>
          <div>
            <div className="header__title">Digital Governance System</div>
            <div className="header__subtitle">Government of Tamil Nadu</div>
          </div>
        </Link>

        <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`header__link ${location.pathname === link.path ? 'header__link--active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/login" className="header__login-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <Shield size={16} /> Officer Login
          </Link>
        </nav>

        <button className="header__mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
