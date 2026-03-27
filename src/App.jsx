import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookingPage from './pages/BookingPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="header">
          <nav className="nav" aria-label="Main navigation">
            <div className="logo">
              <Link to="/" aria-label="Little Lemon home">
                <img src="/logo.png" alt="Little Lemon Logo" className="logo-img" />
                <span className="logo-text">Little Lemon</span>
              </Link>
            </div>
            <ul className="nav-links">
              <li><Link to="/" aria-label="Go to home page">Home</Link></li>
              <li><Link to="/booking" aria-label="Reserve a table">Reservations</Link></li>
              <li><Link to="/about" aria-label="About Little Lemon">About</Link></li>
              <li><Link to="/menu" aria-label="View our menu">Menu</Link></li>
            </ul>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/confirmed" element={<ConfirmedBookingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </main>

        <footer className="footer" aria-label="Footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Little Lemon</h3>
              <p>Chicago, Illinois</p>
              <p>123 Restaurant Street</p>
              <p>Tel: (555) 123-4567</p>
            </div>
            <div className="footer-section">
              <h3>Opening Hours</h3>
              <p>Mon-Fri: 11:00 - 22:00</p>
              <p>Sat-Sun: 10:00 - 23:00</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <ul className="social-links">
                <li><a href="#" aria-label="Facebook">Facebook</a></li>
                <li><a href="#" aria-label="Instagram">Instagram</a></li>
                <li><a href="#" aria-label="Twitter">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Little Lemon. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// HomePage Component
const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero" aria-label="Hero section">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
          <Link to="/booking" className="cta-button" aria-label="Reserve a table now">
            Reserve a Table
          </Link>
        </div>
        <div className="hero-image">
          <img src="/hero-image.jpg" alt="Delicious Mediterranean food" />
        </div>
      </section>

      <section className="specials" aria-label="Weekly specials">
        <div className="section-header">
          <h2>This Week's Specials!</h2>
          <button className="online-menu-button" aria-label="View online menu">
            Online Menu
          </button>
        </div>
        <div className="specials-grid">
          <div className="special-card">
            <img src="/greek-salad.jpg" alt="Greek Salad" />
            <h3>Greek Salad</h3>
            <p className="price">$12.99</p>
            <p>Feta cheese, olives, cucumber, tomato, red onion</p>
          </div>
          <div className="special-card">
            <img src="/bruschetta.jpg" alt="Bruschetta" />
            <h3>Bruschetta</h3>
            <p className="price">$8.99</p>
            <p>Grilled bread with tomatoes, garlic, basil</p>
          </div>
          <div className="special-card">
            <img src="/lemon-dessert.jpg" alt="Lemon Dessert" />
            <h3>Lemon Dessert</h3>
            <p className="price">$6.99</p>
            <p>Fresh lemon cake with berries</p>
          </div>
        </div>
      </section>

      <section className="testimonials" aria-label="Customer testimonials">
        <h2>Testimonials</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>"Amazing food! The atmosphere is perfect for a romantic dinner."</p>
            <p className="customer">- Sarah J.</p>
          </div>
          <div className="testimonial-card">
            <p>"Best Mediterranean food in Chicago! Highly recommend the Greek salad."</p>
            <p className="customer">- Michael T.</p>
          </div>
          <div className="testimonial-card">
            <p>"Excellent service and delicious food. Will definitely come back!"</p>
            <p className="customer">- Emily R.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

// AboutPage Component
const AboutPage = () => {
  return (
    <div className="about-page">
      <h1>About Little Lemon</h1>
      <div className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>Little Lemon is a family-owned Mediterranean restaurant located in the heart of Chicago. Founded in 2020, we have been serving traditional recipes with a modern twist to our beloved customers.</p>
          <p>Our mission is to provide an authentic Mediterranean dining experience using fresh, locally-sourced ingredients.</p>
        </div>
        <div className="about-image">
          <img src="/restaurant.jpg" alt="Little Lemon restaurant interior" />
        </div>
      </div>
    </div>
  );
};

// MenuPage Component
const MenuPage = () => {
  return (
    <div className="menu-page">
      <h1>Our Menu</h1>
      <div className="menu-categories">
        <div className="menu-category">
          <h2>Appetizers</h2>
          <ul>
            <li>Bruschetta - $8.99</li>
            <li>Greek Salad - $12.99</li>
            <li>Hummus Plate - $7.99</li>
          </ul>
        </div>
        <div className="menu-category">
          <h2>Main Courses</h2>
          <ul>
            <li>Lamb Chops - $24.99</li>
            <li>Chicken Souvlaki - $18.99</li>
            <li>Vegetarian Moussaka - $16.99</li>
          </ul>
        </div>
        <div className="menu-category">
          <h2>Desserts</h2>
          <ul>
            <li>Lemon Dessert - $6.99</li>
            <li>Baklava - $5.99</li>
            <li>Greek Yogurt with Honey - $4.99</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// ConfirmedBookingPage Component (déclaré une seule fois)
const ConfirmedBookingPage = () => {
  return (
    <div className="confirmed-booking-page">
      <div className="confirmation-card">
        <h1>Booking Confirmed! 🎉</h1>
        <p>Thank you for choosing Little Lemon.</p>
        <p>Your table has been successfully reserved.</p>
        <p>We look forward to serving you!</p>
        <Link to="/" className="home-button" aria-label="Return to home page">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default App;