import React from 'react';
import '../styles/Footer.css';

/**
 * Footer component - Simple footer displayed on all pages
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; 2026 KindLink - Secure Anonymous Campus Gifting</p>
        <p>Gifts exchanged anonymously • No real names • 100% Private</p>
      </div>
    </footer>
  );
};

export default Footer;
