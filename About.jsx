import { placeholder } from "../data/placeholder";
import ThaliDivider from "../components/ThaliDivider";
import usePageMeta from "../hooks/usePageMeta";
import "./About.css";

export default function About() {
  usePageMeta(
    "Our Story | Mavshi's Kitchen — Homemade Maharashtrian Food, Panvel",
    "Learn the story behind Mavshi's Kitchen — a gharguti khanaval bringing homemade Maharashtrian cooking to Panvel and Navi Mumbai families."
  );

  return (
    <div>
      <section className="section about-hero">
        <div className="container about-hero__grid">
          <div>
            <span className="eyebrow">Our Story</span>
            <h1>Our Story</h1>
            <p>
              Mavshi's Kitchen started with a simple idea: bring the feeling
              of a home-cooked Maharashtrian meal to families in Panvel and
              Navi Mumbai who miss the taste of ghar ka khana on a busy day.
            </p>
            <p>
              We cook the way a mavashi — a mother's sister — would: fresh
              vegetables and seafood bought each morning, spices ground the
              traditional way, and recipes that haven't changed in
              generations. No shortcuts, no pre-made bases — just gharguti
              khanaval cooking done properly.
            </p>
            <p>
              From fish thalis inspired by the Konkan coast to everyday
              comforts like pithla-bhakri and solkadhi, every dish is made to
              taste like it came from someone's own kitchen — because it did.
            </p>
          </div>
          <img
            src={placeholder("Our Restaurant", { tone: 2, w: 700, h: 560 })}
            alt="Mavshi's Kitchen restaurant"
            loading="lazy"
            className="about-hero__image"
          />
        </div>
      </section>

      <ThaliDivider />

      <section className="section section--tinted">
        <div className="container about-values">
          <div className="section-head">
            <span className="eyebrow">What We Stand For</span>
            <h2>Homemade, traditional, honest food</h2>
          </div>
          <div className="grid grid-4">
            <ValueCard title="Homemade Taste" text="Every recipe is a family recipe, not a restaurant formula." />
            <ValueCard title="Fresh Ingredients" text="Sourced daily — nothing sits in the fridge for a week." />
            <ValueCard title="Authentic Cooking" text="Traditional Maharashtrian and Konkan techniques, done right." />
            <ValueCard title="Local Community" text="Proudly serving Panvel and Navi Mumbai families, one thali at a time." />
          </div>
        </div>
      </section>

      <section className="section about-promise">
        <div className="container about-promise__inner">
          <img
            src={placeholder("Home-style Cooking", { tone: 0, w: 700, h: 560 })}
            alt="Home-style Maharashtrian cooking at Mavshi's Kitchen"
            loading="lazy"
            className="about-promise__image"
          />
          <div>
            <span className="eyebrow">Our Promise</span>
            <h2>“Every plate should feel like it came from home.”</h2>
            <p>
              That's the standard we hold ourselves to with every thali,
              every fry, every bowl of solkadhi that leaves our kitchen.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ title, text }) {
  return (
    <div className="value-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
