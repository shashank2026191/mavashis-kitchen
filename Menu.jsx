import { useState } from "react";
import MenuCard from "../components/MenuCard";
import menu, { categories } from "../data/menu";
import usePageMeta from "../hooks/usePageMeta";
import business from "../config/business";
import "./Menu.css";

export default function Menu() {
  usePageMeta(
    "Menu | Mavshi's Kitchen — Maharashtrian Thali, Fish Fry & More in Panvel",
    "Browse the full Mavshi's Kitchen menu: Maharashtrian veg, chicken and fish thalis, seafood fry, bhakri, pithla, solkadhi and more, all made fresh in Panvel, Navi Mumbai."
  );

  const [active, setActive] = useState("all");

  const items = active === "all" ? menu : menu.filter((d) => d.category === active);

  return (
    <div className="menu-page section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">आमचा मेनू — {business.subtitle}</span>
          <h1>Our Menu</h1>
          <p>
            Signature Kokani thalis, fresh tawa fry, home-style curries,
            chicken, egg and sides — made fresh every day.
          </p>
        </div>

        <div className="menu-page__filters" role="group" aria-label="Filter menu by category">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`menu-page__filter-btn${active === cat.id ? " is-active" : ""}`}
              onClick={() => setActive(cat.id)}
              aria-pressed={active === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-3">
          {items.map((dish) => (
            <MenuCard key={dish.id} dish={dish} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="menu-page__empty">No dishes in this category yet.</p>
        )}
      </div>
    </div>
  );
}
