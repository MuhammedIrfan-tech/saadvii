import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container-lg footer-content">
        <div className="row mb-4">
          <div className="col-md-4 mb-4">
            <h5 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '700' }}>
              Aesthetic Boutique
            </h5>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              Your premier destination for premium fashion, exclusive designs, and exceptional style.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <h5 style={{ marginBottom: '1rem' }}>Quick Links</h5>
            <div className="footer-links d-flex flex-column" style={{ gap: '0.75rem !important' }}>
              <a href="#services">Why Shop With Us</a>
              <a href="#collections">Collections</a>
              <a href="#about">About Us</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <h5 style={{ marginBottom: '1rem' }}>Connect</h5>
            <div className="social-icons">
              <a href="#facebook" title="Facebook">
                <FaFacebook />
              </a>
              <a href="#instagram" title="Instagram">
                <FaInstagram />
              </a>
              <a href="#twitter" title="Twitter">
                <FaTwitter />
              </a>
              <a href="#linkedin" title="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {currentYear} I Give Boutique. All rights reserved.</p>
      </div>
    </footer>
  )
}
