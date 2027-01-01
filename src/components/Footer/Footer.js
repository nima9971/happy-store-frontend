import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faFacebook, 
  faTwitter, 
  faInstagram, 
  faLinkedin 
} from "@fortawesome/free-brands-svg-icons";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-container">
        
        {/* TOP SECTION: Logo & Links */}
        <div className="footer-top">
          
          {/* Column 1: Brand & Description */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/assets/logo.png" alt="Happy Shop" />
            </Link>
            <p className="footer-desc">
              Curating the best products for your lifestyle. Experience premium quality and seamless shopping with Happy Shop.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href="#" className="social-icon"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="#" className="social-icon"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="#" className="social-icon"><FontAwesomeIcon icon={faLinkedin} /></a>
            </div>
          </div>

          {/* Column 2: Shop Links */}
          <div className="footer-links">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/new-arrivals">New Arrivals</Link></li>
              <li><Link to="/top-rated">Top Rated</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/sale">Sale</Link></li>
            </ul>
          </div>

          {/* Column 3: Support Links */}
          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/shipping">Shipping & Returns</Link></li>
              <li><Link to="/track">Track Order</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-newsletter">
            <h4>Stay in the loop</h4>
            <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>

        </div>

        {/* BOTTOM SECTION: Copyright */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Happy Shop. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}