import React from 'react';
import './ContactPage.css'; // You'll need to create this CSS file

const ContactPage = () => {
  return (
    <div className="contact-page">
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
          <h1 className="hero-title">Get in Touch</h1>
          <p className="hero-subtitle">Experience luxury in every interaction. Reach out to us for inquiries, collaborations, or to elevate your wardrobe.</p>
        </div>
      </section>

      {/* Contact Form and Details */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-form">
            <h2>Send Us a Message</h2>
            <form>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
          <div className="contact-details">
            <h2>Contact Information</h2>
            <div className="detail-item">
              <i className="icon">📍</i>
              <p>123 Luxury Avenue, Royal City, RC 12345</p>
            </div>
            <div className="detail-item">
              <i className="icon">📞</i>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="detail-item">
              <i className="icon">✉️</i>
              <p>info@fashionbrand.com</p>
            </div>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Find Us</h2>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153166!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d4a32ddf9b!2sFederation%20Square!5e0!3m2!1sen!2sus!4v1633072800000!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Location Map"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2023 FashionBrand. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactPage;