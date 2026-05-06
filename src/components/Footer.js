import React from 'react';

const Footer = ({ scrollToSection }) => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#home" className="footer-logo" onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}>
            Weekly<span>Journey</span>
          </a>
          <p>Documenting growth, one week at a time.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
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
          </ul>
        </div>
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="GitHub">⌘</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Weekly Journey. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
