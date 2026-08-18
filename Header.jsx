import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button";
import business from "../config/business";
import "./Header.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/order-online", label: "Order Online" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes via a link click
  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="container site-header__inner">
        <NavLink to="/" className="site-header__logo" onClick={closeMenu}>
          <span className="site-header__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="36" height="36">
              <circle cx="20" cy="20" r="19" fill="var(--maroon)" />
              <circle cx="20" cy="20" r="13" fill="var(--cream)" />
              <circle cx="20" cy="20" r="5.5" fill="var(--turmeric)" />
            </svg>
          </span>
          <span className="site-header__logo-text">
            Mavshi's <em>Kitchen</em>
          </span>
        </NavLink>

        <nav className="site-header__nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                "site-header__link" + (isActive ? " site-header__link--active" : "")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__cta">
          <Button to="/order-online" variant="accent">
            Order Now
          </Button>
        </div>

        <button
          type="button"
          className={`site-header__burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-nav${open ? " mobile-nav--open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                "mobile-nav__link" + (isActive ? " mobile-nav__link--active" : "")
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/order-online" variant="accent" onClick={closeMenu} className="mobile-nav__cta">
            Order Now
          </Button>
          <a className="mobile-nav__call" href={`tel:${business.phone}`}>
            Or call {business.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
