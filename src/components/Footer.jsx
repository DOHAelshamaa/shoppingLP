import { ShoppingBag } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-column">
          <h3 className="footer-brand">
            <ShoppingBag size={20} />
            Shopping
          </h3>
          <p>Your one-stop shop for amazing deals every day.</p>
        </div>
        <div className="footer-column">
          <h4>Customer Service</h4>
          <ul>
            <li>Help Center</li>
            <li>Returns & Refunds</li>
            <li>Shipping Info</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>About</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">© 2026 Shopping. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
