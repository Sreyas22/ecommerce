import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

import ProductList from '../components/ProductList/ProductList';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <main>
        <h1>Welcome to Foodtric</h1>
        <h2>Our Products</h2>
        <ProductList />
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Foodtric</h3>
            <p>Delivering delicious meals since 2023</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/menu">Our Menu</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="https://facebook.com/foodtric">Facebook</a>
              <a href="https://instagram.com/foodtric">Instagram</a>
              <a href="https://twitter.com/foodtric">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Foodtric. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;