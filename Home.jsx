import Hero from "../components/Hero";
import FoodCard from "../components/FoodCard";
import ReviewCard from "../components/ReviewCard";
import CTASection from "../components/CTASection";
import ThaliDivider from "../components/ThaliDivider";
import Button from "../components/Button";
import menu, { featuredIds } from "../data/menu";
import reviews from "../data/reviews";
import business from "../config/business";
import usePageMeta from "../hooks/usePageMeta";
import "./Home.css";

const featuredDishes = featuredIds
  .map((id) => menu.find((dish) => dish.id === id))
  .filter(Boolean);

const FEATURES = [
  {
    title: "Authentic Homemade Taste",
    text: "Recipes passed down within the family, cooked the way they always have been — nothing fast-food about it.",
    icon: "🍲",
  },
  {
    title: "Fresh Ingredients",
    text: "Vegetables, spices and seafood sourced fresh daily — no pre-made bases, no shortcuts.",
    icon: "🌿",
  },
  {
    title: "Traditional Recipes",
    text: "Classic Maharashtrian and Konkan preparations, made the gharguti way from scratch.",
    icon: "📜",
  },
  {
    title: "Affordable Prices",
    text: "Home-style thalis and specials priced for everyday eating, not just special occasions.",
    icon: "🪙",
  },
];

export default function Home() {
  usePageMeta(
    "Mavshi's Kitchen | Homemade Maharashtrian Food in Panvel, Navi Mumbai",
    "Authentic, homemade-style Maharashtrian gharguti khanaval food in Panvel, Navi Mumbai. Fresh thalis, seafood, chicken and vegetarian specials — order online or visit us."
  );

  return (
    <>
      <Hero />

      <ThaliDivider />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Featured Dishes</span>
            <h2>Straight from our thali to yours</h2>
            <p>A taste of what's cooking today — the full menu has even more.</p>
          </div>
          <div className="grid grid-4">
            {featuredDishes.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
          <div className="home__menu-more">
            <Button to="/menu" variant="secondary">
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      <ThaliDivider />

      <section className="section section--tinted">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Mavshi's Kitchen</span>
            <h2>Why choose us</h2>
          </div>
          <div className="grid grid-4">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-card__icon" aria-hidden="true">
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Customer Reviews</span>
            <h2>What our customers say</h2>
            <p>
              Sample reviews shown for preview — replace with real Google
              reviews once the business profile is live.
            </p>
          </div>
          <div className="grid grid-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      <section className="section">
        <div className="container home__location">
          <div>
            <span className="eyebrow">Find Us</span>
            <h2>Mavshi's Kitchen — {business.address.short}</h2>
            <p>{business.address.line2}</p>
            <Button href={business.links.googleMaps} variant="primary">
              Find Us on Google Maps
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
