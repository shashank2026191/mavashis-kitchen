import { Link } from "react-router-dom";
import business from "../config/business";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <span className="site-footer__logo">Mavshi's Kitchen</span>
          <p className="site-footer__tagline">{business.tagline}</p>
          <div className="site-footer__order-links">
            <a href={business.links.zomato} target="_blank" rel="noopener noreferrer">
              Zomato
            </a>
            <a href={business.links.swiggy} target="_blank" rel="noopener noreferrer">
              Swiggy
            </a>
          </div>
        </div>

        <div className="site-footer__col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/order-online">Order Online</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="site-footer__col">
          <h4>Visit Us</h4>
          <p>{business.address.line2}</p>
          <a href={business.links.googleMaps} target="_blank" rel="noopener noreferrer">
            Get Directions →
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© 2026 Mavshi's Kitchen. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
