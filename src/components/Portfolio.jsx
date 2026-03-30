import React from 'react'
import { FaEye } from 'react-icons/fa'

export default function Portfolio() {
  const portfolioItems = [
    {
      title: 'Summer Collection',
      category: 'Dresses & Skirts',
      image: 'https://wholetex.sgp1.cdn.digitaloceanspaces.com/full/summer-collection-beautiful-heavy-anarkali-kurti-2869.jpg'
    },
    {
      title: 'Winter Essentials',
      category: 'Coats & Jackets',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRJ_ghqNqjizrL3jdPL5aBVJZAqNiXzNf9jw&s'
    },
    {
      title: 'Casual Wear',
      category: 'Jeans & Tops',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop'
    },
    {
      title: 'Accessories',
      category: 'Bags & Jewelry',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop'
    },
    {
      title: 'Formal Attire',
      category: 'Evening Wear',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4s4OaSLFjDPM7t7OniurtHiHVXxIm58FGcA&s'
    },
    {
      title: 'Athletic Wear',
      category: 'Sportswear',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop'
    }
  ]

  return (
    <section className="portfolio" id="collections">
      <div className="container-lg">
        <h2 className="section-title" data-aos="fade-up">
          Our Collections
        </h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
          Explore our diverse range of fashion-forward collections
        </p>
        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="portfolio-item"
              data-aos="zoom-in"
              data-aos-delay={`${(index + 1) * 100}`}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover',
                  borderRadius: '15px 15px 0 0'
                }}
              />
              <div className="portfolio-overlay">
                <div className="portfolio-overlay-content">
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                  <button className="portfolio-btn">
                    <FaEye style={{ marginRight: '0.5rem' }} />
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
