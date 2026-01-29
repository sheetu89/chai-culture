import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const chaiMenu = [
    { name: 'Masala Chai', description: 'Traditional spiced tea with cardamom, ginger & cinnamon', price: '₹49', badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop' },
    { name: 'Kulhad Chai', description: 'Authentic clay pot chai with rich earthy flavors', price: '₹59', badge: 'Traditional', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop' },
    { name: 'Adrak Chai', description: 'Strong ginger-infused tea for the bold', price: '₹39', badge: 'Spicy', image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&h=300&fit=crop' },
    { name: 'Elaichi Chai', description: 'Fragrant cardamom tea with a royal touch', price: '₹45', badge: 'Aromatic', image: 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=400&h=300&fit=crop' },
    { name: 'Kesar Chai', description: 'Luxurious saffron-infused premium chai', price: '₹79', badge: 'Premium', image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400&h=300&fit=crop' },
    { name: 'Cutting Chai', description: 'Mumbai-style half-cup of intense flavor', price: '₹25', badge: 'Popular', image: 'https://images.unsplash.com/photo-1561336526-2914f13ceb36?w=400&h=300&fit=crop' },
  ];

  const testimonials = [
    { name: 'Priya Sharma', text: 'The most authentic chai I\'ve had outside my grandmother\'s kitchen. Pure magic in every sip!', rating: 5, location: 'Delhi' },
    { name: 'Rahul Verma', text: 'Kesar Chai is absolutely divine. Worth every rupee for that royal experience.', rating: 5, location: 'Mumbai' },
    { name: 'Ananya Patel', text: 'Finally, a place that understands the art of brewing perfect masala chai!', rating: 5, location: 'Bangalore' },
  ];

  const stats = [
    { number: '50K+', label: 'Cups Served Daily', icon: '🫖' },
    { number: '15+', label: 'Exotic Blends', icon: '🌿' },
    { number: '100%', label: 'Natural Ingredients', icon: '🦋' },
    { number: '4.9★', label: 'Customer Rating', icon: '⭐' },
  ];

  return (
    <div className="App">
      {/* Floating Spices Background */}
      <div className="floating-elements">
        <span className="float-item" style={{left: '10%', animationDelay: '0s'}}>🍂</span>
        <span className="float-item" style={{left: '20%', animationDelay: '2s'}}>✨</span>
        <span className="float-item" style={{left: '70%', animationDelay: '4s'}}>🌿</span>
        <span className="float-item" style={{left: '85%', animationDelay: '1s'}}>🍂</span>
        <span className="float-item" style={{left: '50%', animationDelay: '3s'}}>✨</span>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrollY > 50 ? 'navbar-scrolled' : ''}`}>
        {/* Nav Decorations */}
        <div className="nav-decoration left">✦</div>
        <div className="nav-decoration right">✦</div>
        
        <div className="nav-logo">
          <div className="logo-container">
            <div className="logo-ring"></div>
            <div className="logo-spin">♔</div>
          </div>
          <div className="logo-text">
            <span className="logo-main">CHAI CULTURE</span>
            <span className="logo-tagline">Royal Brews Since 1920</span>
          </div>
        </div>
        
        <ul className="nav-links">
          <li>
            <a href="#home" className="nav-link">
              <span className="nav-icon">⌂</span>
              <span>Home</span>
            </a>
          </li>
          <li>
            <a href="#menu" className="nav-link">
              <span className="nav-icon">☕</span>
              <span>Menu</span>
            </a>
          </li>
          <li>
            <a href="#story" className="nav-link">
              <span className="nav-icon">📜</span>
              <span>Story</span>
            </a>
          </li>
          <li>
            <a href="#testimonials" className="nav-link">
              <span className="nav-icon">★</span>
              <span>Reviews</span>
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link">
              <span className="nav-icon">✉</span>
              <span>Contact</span>
            </a>
          </li>
        </ul>
        
        <div className="nav-actions">
          <button className="nav-icon-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <a href="#menu" className="nav-cta">
            <span className="cta-icon">🛒</span>
            <span>Order Now</span>
            <span className="cta-shine"></span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-glow"></div>
        
        {/* Floating Chai Images */}
        <div className="hero-floating-images">
          <div className="floating-chai left" style={{animationDelay: '0s'}}>
            <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=200&h=200&fit=crop" alt="Masala Chai" />
          </div>
          <div className="floating-chai right" style={{animationDelay: '1s'}}>
            <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop" alt="Kulhad Chai" />
          </div>
          <div className="floating-chai bottom-left" style={{animationDelay: '2s'}}>
            <img src="https://images.unsplash.com/photo-1558857563-b371033873b8?w=150&h=150&fit=crop" alt="Kesar Chai" />
          </div>
          <div className="floating-chai bottom-right" style={{animationDelay: '1.5s'}}>
            <img src="https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=150&h=150&fit=crop" alt="Ginger Chai" />
          </div>
        </div>

        {/* Spice Decorations */}
        <div className="spice-decorations">
          <span className="spice cardamom">🫛</span>
          <span className="spice ginger">🫚</span>
          <span className="spice cinnamon">🍂</span>
          <span className="spice star">⭐</span>
          <span className="spice leaf">🌿</span>
        </div>
        
        <div className="hero-content" style={{transform: `translateY(${scrollY * 0.3}px)`}}>
          <div className="coming-soon-badge">
            <span className="pulse-dot"></span>
            Coming Soon — Grand Opening 2026
          </div>
          
          <div className="logo-container">
            <div className="logo-outer-ring"></div>
            <div className="logo-middle-ring"></div>
            <div className="logo-circle">
              <div className="lotus-petals">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="petal" style={{transform: `rotate(${i * 30}deg)`}}></div>
                ))}
              </div>
              <div className="lotus-pattern">
                <span className="crown-icon">♔</span>
                <span className="cup-icon">☕</span>
              </div>
            </div>
            <div className="logo-sparkles">
              <span style={{top: '0', left: '50%'}}>✦</span>
              <span style={{top: '50%', right: '0'}}>✦</span>
              <span style={{bottom: '0', left: '50%'}}>✦</span>
              <span style={{top: '50%', left: '0'}}>✦</span>
            </div>
          </div>

          <h1 className="hero-title">
            <span className="title-line">CHAI</span>
            <span className="title-line accent">CULTURE</span>
          </h1>
          
          <p className="tagline">
            <span className="tagline-decorator">✦</span>
            Brew the Royal Tradition
            <span className="tagline-decorator">✦</span>
          </p>
          
          <p className="subtitle">Where ancient recipes meet modern elegance</p>

          {/* Marquee Text */}
          <div className="hero-marquee">
            <div className="marquee-content">
              <span>☕ Premium Assam Tea</span>
              <span>✦</span>
              <span>🌿 Hand-picked Spices</span>
              <span>✦</span>
              <span>👑 Royal Recipes</span>
              <span>✦</span>
              <span>🏺 Traditional Brewing</span>
              <span>✦</span>
              <span>☕ Premium Assam Tea</span>
              <span>✦</span>
              <span>🌿 Hand-picked Spices</span>
              <span>✦</span>
              <span>👑 Royal Recipes</span>
              <span>✦</span>
              <span>🏺 Traditional Brewing</span>
              <span>✦</span>
            </div>
          </div>
          
          <div className="hero-buttons">
            <a href="#menu" className="cta-button primary">
              <span>Explore Menu</span>
              <span className="btn-arrow">→</span>
            </a>
            <a href="#story" className="cta-button secondary">Our Story</a>
          </div>

          {/* Trust Badges with Scroll Indicator */}
          <div className="hero-bottom-row">
            <div className="trust-badge">
              <span>🌱</span>
              <span>100% Organic</span>
            </div>
            
            <div className="scroll-indicator">
              <span className="scroll-text">Scroll to explore</span>
              <span className="scroll-line"></span>
            </div>
            
            <div className="trust-badge">
              <span>🏆</span>
              <span>Award Winning</span>
            </div>
            
            <div className="trust-badge">
              <span>❤️</span>
              <span>Made with Love</span>
            </div>
          </div>
        </div>

        <div className="steam-container">
          <div className="steam-animation">
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{animationDelay: `${i * 0.4}s`}}></span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <span className="stat-icon">{stat.icon}</span>
            <span className="stat-number">{stat.number}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-header">
          <span className="section-badge">Why Choose Us</span>
          <h2>The Chai Culture Experience</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-steam">
              <span>〰</span>
              <span>〰</span>
            </div>
            <div className="feature-image-wrap">
              <img src="https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=400&q=80" alt="Premium Tea" />
            </div>
            <h3>Premium Leaves</h3>
            <p>Sourced from the finest tea gardens of Assam & Darjeeling at peak harvest</p>
            <div className="feature-spices">
              <span>🫚</span>
              <span>🌿</span>
              <span>✦</span>
            </div>
          </div>
          <div className="feature-card featured">
            <div className="feature-crown">👑</div>
            <div className="feature-steam">
              <span>〰</span>
              <span>〰</span>
            </div>
            <div className="feature-image-wrap">
              <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80" alt="Royal Chai" />
            </div>
            <h3>Royal Recipes</h3>
            <p>Secret recipes from the royal kitchens of Rajasthan, perfected over centuries</p>
            <div className="feature-spices">
              <span>🫚</span>
              <span>🌿</span>
              <span>✦</span>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-steam">
              <span>〰</span>
              <span>〰</span>
            </div>
            <div className="feature-image-wrap">
              <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80" alt="Fresh Spices" />
            </div>
            <h3>Fresh Daily</h3>
            <p>Hand-ground spices prepared fresh every morning before dawn</p>
            <div className="feature-spices">
              <span>🫚</span>
              <span>🌿</span>
              <span>✦</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="menu-bg-decoration"></div>
        <div className="section-header">
          <span className="section-badge gold">Our Menu</span>
          <h2>Signature Chai Collection</h2>
          <div className="menu-divider">
            <span className="divider-line"></span>
            <span className="divider-icon rotating">☕</span>
            <span className="divider-line"></span>
          </div>
        </div>
        
        <div className="menu-grid">
          {chaiMenu.map((item, index) => (
            <div key={index} className="menu-card" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="card-badge">{item.badge}</div>
              <div className="card-image">
                <img src={item.image} alt={item.name} />
                <div className="image-overlay">
                  <span className="overlay-price">{item.price}</span>
                  <button className="order-now-btn">
                    <span>🛒</span>
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                  <button className="add-btn">
                    <span>+</span>
                  </button>
                </div>
              </div>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="story-section">
        <div className="story-bg"></div>
        
        {/* Floating Decorations */}
        <div className="story-float-decor">
          <span className="float-leaf">🍂</span>
          <span className="float-sparkle">✦</span>
          <span className="float-leaf right">🌿</span>
        </div>
        
        <div className="story-header">
          <span className="section-badge">Our Journey</span>
          <h2>A Tale of <span className="accent">Royal Heritage</span></h2>
          <p className="story-subtitle">From the palaces of Rajasthan to your cup</p>
        </div>
        
        <div className="story-content-grid">
          {/* Left Side - Main Image */}
          <div className="story-main-image">
            <div className="image-gold-frame">
              <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&q=80" alt="Traditional Chai Making" />
              <div className="frame-corner top-left"></div>
              <div className="frame-corner top-right"></div>
              <div className="frame-corner bottom-left"></div>
              <div className="frame-corner bottom-right"></div>
            </div>
            <div className="image-badge">
              <span className="badge-year">EST. 2024</span>
            </div>
          </div>
          
          {/* Right Side - Timeline */}
          <div className="story-timeline">
            <div className="timeline-line"></div>
            
            <div className="timeline-item">
              <div className="timeline-dot">
                <span>🌱</span>
              </div>
              <div className="timeline-content">
                <span className="timeline-year">The Beginning</span>
                <h4>Ancient Origins</h4>
                <p>In the heart of ancient India, where maharajas sipped chai from golden cups, a tradition was born that would transcend time itself.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot">
                <span>🏔️</span>
              </div>
              <div className="timeline-content">
                <span className="timeline-year">The Journey</span>
                <h4>Sourcing Excellence</h4>
                <p>We traveled from the misty hills of Darjeeling to the spice markets of Kerala, gathering the finest ingredients and most precious recipes.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot">
                <span>👑</span>
              </div>
              <div className="timeline-content">
                <span className="timeline-year">Today</span>
                <h4>Royal Experience</h4>
                <p>We bring that royal experience to you, crafted with the same passion and precision that once graced the palaces of Rajasthan.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Quote */}
        <div className="story-quote">
          <span className="quote-mark">❝</span>
          <p>Every cup of chai should be a journey through centuries of Indian heritage.</p>
          <div className="quote-author">
            <span className="author-line"></span>
            <span className="author-name">— The Chai Culture Philosophy</span>
          </div>
        </div>
        
        {/* Story Stats */}
        <div className="story-stats">
          <div className="story-stat">
            <span className="stat-icon">📍</span>
            <span className="stat-value">7+</span>
            <span className="stat-text">States Explored</span>
          </div>
          <div className="story-stat">
            <span className="stat-icon">📜</span>
            <span className="stat-value">50+</span>
            <span className="stat-text">Ancient Recipes</span>
          </div>
          <div className="story-stat">
            <span className="stat-icon">🌿</span>
            <span className="stat-value">100%</span>
            <span className="stat-text">Authentic Spices</span>
          </div>
          <div className="story-stat">
            <span className="stat-icon">❤️</span>
            <span className="stat-value">∞</span>
            <span className="stat-text">Passion & Love</span>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-header light">
          <span className="section-badge">Testimonials</span>
          <h2>What Our Guests Say</h2>
          <div className="menu-divider">
            <span className="divider-line light"></span>
            <span className="divider-icon">❝</span>
            <span className="divider-line light"></span>
          </div>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-mark">❝</div>
              <p className="testimonial-text">{item.text}</p>
              <div className="testimonial-rating">
                {'⭐'.repeat(item.rating)}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{item.name[0]}</div>
                <div className="author-info">
                  <span className="author-name">{item.name}</span>
                  <span className="author-location">📍 {item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Section */}
      <section className="instagram-section">
        {/* Floating Decorations */}
        <div className="insta-floating-leaf left">🍃</div>
        <div className="insta-floating-leaf right">🍃</div>
        <div className="insta-floating-sparkle top-right">✦</div>
        <div className="insta-floating-sparkle bottom-left">✦</div>
        
        <div className="insta-content">
          <span className="insta-badge">FOLLOW US</span>
          <h2 className="insta-handle">@chaiculture</h2>
          <p className="insta-subtitle">Join our community of chai lovers</p>
        </div>
        
        <div className="instagram-cards-container">
          {[
            { image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&q=80', icon: '🫖', color: '#E8B4B8' },
            { image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300&q=80', icon: '☕', color: '#8B7355' },
            { image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=300&q=80', icon: '🌿', color: '#A8D5BA' },
            { image: 'https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=300&q=80', icon: '✧', color: '#F9D976' },
            { image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&q=80', icon: '🏺', color: '#D4B896' },
            { image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80', icon: '♕', color: '#E8C872' }
          ].map((item, i) => (
            <div 
              key={i} 
              className={`insta-card card-${i + 1}`}
              style={{ '--card-accent': item.color }}
            >
              <img src={item.image} alt="Chai Culture" className="card-image" />
              <div className="card-overlay">
                <span className="card-icon">{item.icon}</span>
              </div>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-decoration left">✦</div>
        <div className="contact-decoration right">✦</div>
        
        <div className="section-header light">
          <span className="section-badge gold">Visit Us</span>
          <h2>Experience The Royal Treatment</h2>
        </div>
        
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Location</h3>
            <p>123 Royal Chai Street</p>
            <p>Mumbai, Maharashtra 400001</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
            <p>hello@chaiculture.com</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">⏰</div>
            <h3>Hours</h3>
            <p>Mon - Sat: 6 AM - 11 PM</p>
            <p>Sunday: 7 AM - 10 PM</p>
          </div>
        </div>

        <div className="newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe for exclusive offers and chai recipes</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe ✨</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        {/* Footer Top Wave */}
        <div className="footer-wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="#1A0F05"/>
          </svg>
        </div>

        {/* Floating Decorations */}
        <div className="footer-floating">
          <span className="footer-float-item" style={{left: '5%', top: '20%'}}>☕</span>
          <span className="footer-float-item" style={{right: '8%', top: '30%'}}>🍂</span>
          <span className="footer-float-item" style={{left: '15%', bottom: '20%'}}>✨</span>
          <span className="footer-float-item" style={{right: '15%', bottom: '25%'}}>🌿</span>
        </div>

        <div className="footer-main">
          {/* Logo Section */}
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <div className="footer-logo-circle">
                <span className="footer-crown">♔</span>
                <span className="footer-cup">☕</span>
              </div>
            </div>
            <div className="footer-logo-text">
              <span>CHAI CULTURE</span>
            </div>
            <p className="footer-tagline">✦ Brew the Royal Tradition ✦</p>
            <p className="footer-description">
              Crafting authentic Indian chai experiences since 2024. Every cup tells a story of heritage and passion.
            </p>
            
            {/* Social Icons */}
            <div className="footer-social">
              <a href="#" className="social-icon instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="social-icon facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="social-icon twitter" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="social-icon youtube" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Links Sections */}
          <div className="footer-links">
            <div className="footer-column">
              <h4><span className="column-icon">🧭</span> Explore</h4>
              <a href="#home"><span className="link-arrow">→</span> Home</a>
              <a href="#menu"><span className="link-arrow">→</span> Our Menu</a>
              <a href="#story"><span className="link-arrow">→</span> Our Story</a>
              <a href="#testimonials"><span className="link-arrow">→</span> Reviews</a>
            </div>
            <div className="footer-column">
              <h4><span className="column-icon">☕</span> Chai Types</h4>
              <a href="#menu"><span className="link-arrow">→</span> Masala Chai</a>
              <a href="#menu"><span className="link-arrow">→</span> Kulhad Chai</a>
              <a href="#menu"><span className="link-arrow">→</span> Kesar Chai</a>
              <a href="#menu"><span className="link-arrow">→</span> Cutting Chai</a>
            </div>
            <div className="footer-column">
              <h4><span className="column-icon">�</span> Contact</h4>
              <p className="footer-contact-item">
                <span>🏠</span> 123 Royal Chai Street, Mumbai
              </p>
              <p className="footer-contact-item">
                <span>📱</span> +91 98765 43210
              </p>
              <p className="footer-contact-item">
                <span>📧</span> hello@chaiculture.com
              </p>
              <p className="footer-contact-item">
                <span>🕐</span> 6 AM - 11 PM Daily
              </p>
            </div>
          </div>
        </div>

        {/* Footer Divider */}
        <div className="footer-divider">
          <span className="divider-line"></span>
          <span className="divider-chai">☕</span>
          <span className="divider-line"></span>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">© 2026 Chai Culture. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <span>•</span>
              <a href="#">Terms of Service</a>
              <span>•</span>
              <a href="#">Careers</a>
            </div>
          </div>
          <div className="footer-made-with">
            <p>Crafted with <span className="heart-beat">❤️</span> and premium chai leaves</p>
          </div>
          <div className="footer-decoration">
            <span>☕</span>
            <span>✦</span>
            <span>🍂</span>
            <span>✦</span>
            <span>🌿</span>
            <span>✦</span>
            <span>👑</span>
            <span>✦</span>
            <span>☕</span>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        className={`back-to-top ${scrollY > 500 ? 'visible' : ''}`}
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
      >
        ↑
      </button>
    </div>
  );
}

export default App;
