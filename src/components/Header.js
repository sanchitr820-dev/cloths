import React from 'react';
import './Header.css'; // Assuming you have a CSS file for styles

const Header = () => {
  return (
    <header className="header">
      <a href="#home" className="logo">𝕾𝖜𝖆𝖌𝕾𝖙𝖎𝖙𝖈𝖍</a> {/* Placeholder for logo */}
      <nav className="nav">
        <a href="#mens" className="nav-link">
          Mens
        </a>
        <a href="#womens" className="nav-link">
          Womens
        </a>
        <a href="#contact" className="nav-link">
          Contact
        </a>
        <a href="#about" className="nav-link">
          About
        </a>
        <a href="#login" className="nav-link">
          Login
        </a>
      </nav>
    </header>
  );
};

export default Header;