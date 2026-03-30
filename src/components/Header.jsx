import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg navbar-light px-md-5 px-3">
        <div className="container-fluid">
          <a className="navbar-brand" href="#home">
            Aesthetic Boutique
          </a>
          <button
            className="navbar-toggler d-lg-none"
            onClick={toggleMobileMenu}
            style={{ border: 'none' }}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          <div
            className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">
                  Services
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#collections">
                  Collections
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
            <button className="cta-btn ms-lg-3 d-lg-block d-none">Get Started</button>
          </div>
        </div>
      </nav>
    </header>
  )
}
