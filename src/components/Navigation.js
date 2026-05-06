import React from 'react';

const Navigation = ({ isMobileMenuOpen, toggleMobileMenu, scrollToSection }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => {
          e.preventDefault();
          scrollToSection('home');
        }}>
          Weekly<span>Journey</span>
        </a>
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}>Home</a></li>
          <li><a href="#blog" onClick={(e) => {
            e.preventDefault();
            scrollToSection('blog');
          }}>Blog</a></li>
          <li><a href="#about" onClick={(e) => {
            e.preventDefault();
            scrollToSection('about');
          }}>About</a></li>
          <li><a href="#contact" onClick={(e) => {
            e.preventDefault();
            scrollToSection('contact');
          }}>Contact</a></li>
        </ul>
        <button className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
