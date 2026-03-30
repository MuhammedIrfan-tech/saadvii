import React from 'react'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container-lg">
        <div className="row about-row" data-aos="fade-up">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=500&h=400&fit=crop"
              alt="Fashion Designer"
              style={{
                width: '100%',
                height: '400px',
                borderRadius: '20px',
                boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                objectFit: 'cover'
              }}
              data-aos="fade-right"
              data-aos-delay="100"
            />
          </div>
          <div className="col-lg-6">
            <div className="about-content" data-aos="fade-left" data-aos-delay="100">
              <h2>About Aesthetic Boutique</h2>
              <p>
                I Give Boutique is your destination for premium fashion and exclusive style. Since our inception, we've been committed to curating the finest collections that celebrate individuality, quality, and contemporary design.
              </p>
              <p>
                We believe that fashion should be accessible without compromising on quality. Each piece in our collection is carefully selected to ensure it meets our standards for style, comfort, and durability. Our mission is to help you discover pieces that make you feel confident and beautiful.
              </p>
              <div className="skills-list">
                <span className="skill-tag">Premium Quality</span>
                <span className="skill-tag">Fashion Forward</span>
                <span className="skill-tag">Exclusive Designs</span>
                <span className="skill-tag">Style Consulting</span>
                <span className="skill-tag">Expert Tailoring</span>
                <span className="skill-tag">Customer Care</span>
              </div>
              <button className="btn-primary-grad mt-4">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
