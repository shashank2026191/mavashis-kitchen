import Button from "./Button";
import business from "../config/business";
import "./CTASection.css";

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="container cta-section__inner">
        <h2>आजच घरच्या चवीचा आस्वाद घ्या!</h2>
        <p>Order online in a few taps, or call us directly — fresh, homemade Maharashtrian food, ready for pickup or delivery.</p>
        <div className="cta-section__actions">
          <Button href={business.links.swiggy} variant="accent">
            Order on Swiggy
          </Button>
          <Button href={business.links.zomato} variant="primary">
            Order on Zomato
          </Button>
          <Button href={`tel:${business.phone}`} variant="ghost">
            Call Now
          </Button>
        </div>
      </div>
    </section>
  );
}
