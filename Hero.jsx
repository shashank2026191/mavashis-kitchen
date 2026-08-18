import Button from "./Button";
import business from "../config/business";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="eyebrow">{business.subtitle}</span>
          <h1 className="hero__headline">{business.tagline}</h1>
          <p className="hero__sub">{business.taglineEnglish}</p>

          <div className="hero__actions">
            <Button to="/menu" variant="primary">
              View Menu
            </Button>
            <Button to="/order-online" variant="accent">
              Order Online
            </Button>
            <Button href={business.links.googleMaps} variant="secondary">
              Get Directions
            </Button>
          </div>

          <div className="hero__meta">
            <span>📍 {business.address.short}</span>
            <span>🍽️ Takeaway &amp; Delivery Available</span>
          </div>
        </div>

        <div className="hero__art" aria-hidden="true">
          <ThaliIllustration />
        </div>
      </div>
    </section>
  );
}

/* Signature hero visual: an illustrated steel thali with katoris, standing in
   for a hero photograph so the page always looks intentional even before
   real photography is added. */
function ThaliIllustration() {
  return (
    <svg viewBox="0 0 420 420" className="thali-illustration" role="img" aria-label="Illustration of a traditional Maharashtrian thali">
      <circle cx="210" cy="210" r="200" fill="var(--cream-soft)" />
      <circle cx="210" cy="210" r="180" fill="none" stroke="var(--turmeric-tint)" strokeWidth="2" strokeDasharray="4 8" />
      <circle cx="210" cy="210" r="150" fill="#DADFE3" />
      <circle cx="210" cy="210" r="140" fill="#EDEFF1" />
      <circle cx="210" cy="210" r="70" fill="var(--turmeric)" opacity="0.9" />
      <circle cx="210" cy="210" r="58" fill="#E9A93F" />
      {/* katoris */}
      <circle cx="120" cy="130" r="34" fill="#DADFE3" />
      <circle cx="120" cy="130" r="27" fill="var(--green)" opacity="0.85" />
      <circle cx="300" cy="130" r="34" fill="#DADFE3" />
      <circle cx="300" cy="130" r="27" fill="var(--maroon)" opacity="0.85" />
      <circle cx="120" cy="300" r="30" fill="#DADFE3" />
      <circle cx="120" cy="300" r="23" fill="#F3E7CE" />
      <circle cx="300" cy="300" r="30" fill="#DADFE3" />
      <circle cx="300" cy="300" r="23" fill="var(--maroon-dark)" opacity="0.8" />
      {/* steam */}
      <path d="M195 130 q-10 -20 0 -35 q10 -15 0 -32" stroke="var(--turmeric)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M225 130 q10 -20 0 -35 q-10 -15 0 -32" stroke="var(--turmeric)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
