import {  FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import "./Footer.css"
function Footer() {
    return (
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>Healthy Habits</h3>
            <p>Your journey to a better lifestyle starts here.</p>
            <ul>
          <li>💧 Drink plenty of water</li>
          <li>🧘‍♂ Practice mindfulness or meditation</li>
          <li>🥗 Eat a balanced diet</li>
          {/* <li>🏃‍♀ Exercise regularly</li> */}
          {/* <li>💤 Get enough sleep</li> */}
        </ul>

          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/Home">Home</a></li>
              <li><a href="/About">Build Habits</a></li>
              <li><a href="/Login">Login</a></li>
              <li><a href="/SignUp">Sign Up</a></li>     
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Email: <a href="mailto:contact@healthyhabits.com">contact@healthyhabits.com</a></p>
            <p>Phone: +91 987654321</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={20} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={20} /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className='p10'>&copy; 2025 Healthy Habits. All Rights Reserved.</p>
        </div>
      </footer>
    );
  }
export default Footer;  