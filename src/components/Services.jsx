import React from 'react'

export default function Services() {
  const services = [
    {
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=250&fit=crop',
      title: 'Curated Collections',
      description: 'Handpicked clothing and fashion items that reflect the latest trends and timeless styles.'
    },
    {
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=250&fit=crop',
      title: 'Premium Quality',
      description: 'Superior fabrics and expert craftsmanship ensure every piece meets our high standards.'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-IFyPLRgC1cBUxLyJWxeNZ06EQyLfY0to7Q&s',
      title: 'Exclusive Brands',
      description: "Access to exclusive designer collaborations and limited edition pieces you won't find elsewhere."
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTZpbMRDP2FL6H71rLNt8vqstw7Iy7WgwpxA&s',
      title: 'Personal Styling',
      description: 'Expert style consultations to help you find pieces that perfectly suit your personality and body type.'
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI2aAwldyZt8Rn7PqQzvmNbPnIuaTntXG4lw&s',
      title: 'Custom Alterations',
      description: 'Professional tailoring and alterations to ensure a perfect fit for all your favorite pieces.'
    },
    {
      image: 'https://i.pinimg.com/736x/d2/67/83/d26783956385689dead88b8dcfebe724.jpg',
      title: 'Fast Shipping',
      description: 'Quick and secure delivery options to get your orders to you as fast as possible.'
    }
  ]

  return (
    <section className="services" id="services">
      <div className="container-lg">
        <h2 className="section-title" data-aos="fade-up">
          Why Shop With Us
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Quality, style, and exceptional customer service in every purchase
        </p>
        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div
                className="service-card"
                data-aos="fade-up"
                data-aos-delay={`${(index + 1) * 100}`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '15px 15px 0 0',
                    marginBottom: '1rem'
                  }}
                />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
