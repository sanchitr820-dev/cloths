import React from 'react';
import './LandingPage.css'; // You'll need to create this CSS file

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="logo">𝕾𝖜𝖆𝖌𝕾𝖙𝖎𝖙𝖈𝖍</div>
        <nav className="nav">
          <a href="#mens">Mens</a>
          <a href="#womens">Womens</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#login">Login</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Elevate Your Style</h1>
          <p className="hero-subtitle">Discover the latest trends in men's and women's fashion.</p>
          <button className="cta-button">Shop Now</button>
        </div>
        <div className="hero-image">
          <img src="https://via.placeholder.com/600x400?text=Fashion+Model" alt="Fashion Model" />
        </div>
      </section>

      {/* Mens Section */}
      <section id="mens" className="section">
        <h2>Men's Collection</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/300x300?text=Mens+Shirt" alt="Mens Shirt" />
            <h3>Classic Shirt</h3>
            <p>$49.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/300x300?text=Mens+Pants" alt="Mens Pants" />
            <h3>Modern Pants</h3>
            <p>$79.99</p>
          </div>
        </div>
      </section>

      {/* Womens Section */}
      <section id="womens" className="section">
        <h2>Women's Collection</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/300x300?text=Womens+Dress" alt="Womens Dress" />
            <h3>Elegant Dress</h3>
            <p>$89.99</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/300x300?text=Womens+Top" alt="Womens Top" />
            <h3>Stylish Top</h3>
            <p>$39.99</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about">
        <h2>About Us</h2>
        <p>We are a premium clothing brand dedicated to bringing you the finest fashion pieces. Our collections are designed with quality, comfort, and style in mind.</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2023 FashionBrand. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;