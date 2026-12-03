import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(sectionId);
    }
  };

  return (
    <header className={`lodge-header ${scrolled ? 'lodge-header--scrolled' : ''}`}>
      <div className="lodge-header__container">
        <a
          href="#home"
          className="lodge-header__brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          <span className="lodge-header__logo-mark">LR</span>
          <div className="lodge-header__brand-text">
            <span className="lodge-header__title">Lapologang</span>
            <span className="lodge-header__subtitle">Bush Lodge &amp; Guest House</span>
          </div>
        </a>

        <nav className={`lodge-header__nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <button
            type="button"
            className="lodge-header__link"
            onClick={() => handleLinkClick('home')}
          >
            Home
          </button>
          <button
            type="button"
            className="lodge-header__link"
            onClick={() => handleLinkClick('rooms')}
          >
            Suites &amp; Rates
          </button>
          <button
            type="button"
            className="lodge-header__link"
            onClick={() => handleLinkClick('facilities')}
          >
            Facilities
          </button>
          <button
            type="button"
            className="lodge-header__link"
            onClick={() => handleLinkClick('location')}
          >
            Location &amp; Attractions
          </button>
          <button
            type="button"
            className="lodge-header__cta"
            onClick={() => handleLinkClick('booking-enquiry')}
          >
            Book Now   
          </button>
        </nav>

        <button
          type="button"
          className="lodge-header__hamburger"
          aria-label="Toggle navigation"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Header;