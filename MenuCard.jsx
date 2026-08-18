import Button from "./Button";
import "./MenuCard.css";

export default function MenuCard({ dish }) {
  return (
    <article className="menu-card">
      <div className="menu-card__image-wrap">
        <img src={dish.image} alt={dish.name} loading="lazy" width="800" height="600" />
      </div>
      <div className="menu-card__body">
        {dish.badge && <span className="menu-card__badge">{dish.badge}</span>}
        <div className="menu-card__top">
          <h3>{dish.name}</h3>
          <span className="menu-card__price">₹{dish.price}</span>
        </div>
        <p>{dish.description}</p>
        <Button to="/order-online" variant="secondary" className="menu-card__cta">
          Order Now
        </Button>
      </div>
    </article>
  );
}
