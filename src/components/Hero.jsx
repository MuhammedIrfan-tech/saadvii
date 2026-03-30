import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container-lg">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <h1 data-aos="fade-up">
              Welcome to Aesthetic Boutique
            </h1>
            <p data-aos="fade-up" data-aos-delay="100">
              Discover exclusive fashion, timeless style, and premium quality clothing curated just for you. Express your unique personality with our handpicked collections.
            </p>
            <div className="hero-buttons" data-aos="fade-up" data-aos-delay="200">
              <button className="btn-primary-grad">
                Shop Collections <FaArrowRight style={{ marginLeft: '0.5rem' }} />
              </button>
              <button className="btn-outline-light">
                View Sale
              </button>
            </div>
          </div>
          <div className="col-lg-6" data-aos="zoom-in" data-aos-delay="300">
            <img
              src="https://static01.nyt.com/images/2016/07/21/fashion/21ENCOUNTERS-WEB/21ENCOUNTERS-WEB-articleLarge.jpg?quality=75&auto=webp&disable=upscale"
              alt="Fashion Collection"
              style={{
                width: '100%',
                height: '400px',
                borderRadius: '20px',
                boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
